const { models } = require("../../models/index");
const CacheService = require("../../services/cacheService");
const CustomError = require("../../utils/customError");
const Logger = require("../../services/logger");
const axios = require("axios");
const { Op } = require("sequelize");
const { enquiryMail, adminEnquiryMail } = require("../../services/emailService");

const ServiceEnquiries = models.ServiceEnquiries;

class ServiceEnquiriesController {
  // static async create(req, res, next) {
  //   try {
  //     const data = { ...req.body };
  //     const enquiry = await ServiceEnquiries.create(data);
  //     await CacheService.invalidate("ServiceEnquiries");

  //     Logger.info("New Service Enquiry created");
  //     res.status(201).json({ success: true, data: enquiry, message: "Service Enquiry created" });
  //   } catch (error) {
  //     next(error);
  //   }
  // }
  static async create(req, res, next) {
    try {
      const { recaptcha, enquiry_type, ...rest } = req.body;
      const data = { ...rest, enquiry_type };

      console.log("req.body:", req.body);

      console.log("data:", data);
      console.log("recaptcha:", recaptcha);
      // Validate reCAPTCHA token
      if (enquiry_type === "contact") {
        if (!recaptcha) {
          return res.status(400).json({ success: false, message: "reCAPTCHA token is missing" });
        }

        const recaptchaResponse = await axios.post(
          "https://www.google.com/recaptcha/api/siteverify",
          new URLSearchParams({
            secret: process.env.RECAPTCHA_SECRET_KEY,
            response: recaptcha,
          }).toString(),
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );

        console.log("recaptchaResponse.data:", recaptchaResponse.data);

        const { success, score } = recaptchaResponse.data;

        if (!success || score < 0.5) {
          // Adjust score threshold as needed (0.5 is a common threshold for v3)
          return res.status(400).json({
            success: false,
            message: "reCAPTCHA verification failed. Please try again.",
          });
        }
      }

      // Proceed with creating the service enquiry
      const enquiry = await ServiceEnquiries.create(data); // Use data without recaptcha
      await CacheService.invalidate("ServiceEnquiries");



      if (data.email) {
        enquiryMail(data.email, data.name, data.enquiry_type);
      }

      // Admin notification with all details entered by the user (fire-and-forget)
      (async () => {
        const serviceType = enquiry.service_types
          ? await models.ServiceTypes.findByPk(enquiry.service_types, { attributes: ["type_name"] })
          : null;
        await adminEnquiryMail(enquiry.toJSON(), serviceType?.type_name);
      })().catch((err) => Logger.error(`Admin enquiry mail failed: ${err.message || err}`));


      Logger.info("New Service Enquiry created");
      res.status(201).json({ success: true, data: enquiry, message: "Service Enquiry created" });
    } catch (error) {
      console.error("Error in ServiceEnquiries.create:", error.message || error);
      next(error);
    }
  }
  static async getAll(req, res, next) {
    try {
      const { page, limit } = req.query;
      const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
      const include = [
        {
          model: models.ServiceTypes,
          as: "service_type",
          attributes: ["id", "type_name"],
        },
      ];

      // Paginated flow (admin list). Not cached: create/update/delete only invalidate the "ServiceEnquiries" key.
      if (page || limit) {
        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
        const offset = (pageNum - 1) * limitNum;

        const where = {};
        if (search) {
          where.email = { [Op.iLike]: `%${search}%` };
        }

        const { count, rows } = await ServiceEnquiries.findAndCountAll({
          where,
          include,
          order: [["createdAt", "DESC"]],
          limit: limitNum,
          offset,
          distinct: true,
        });

        const totalPages = Math.ceil(count / limitNum);
        return res.json({
          success: true,
          data: rows,
          total: count,
          pagination: {
            page: pageNum,
            totalPages,
            limit: limitNum,
            offset,
            hasNextPage: pageNum < totalPages,
            hasPrevPage: pageNum > 1,
          },
        });
      }

      // Search by email: query directly, skip cache (arbitrary input would create unbounded cache keys)
      if (search) {
        const enquiries = await ServiceEnquiries.findAll({
          where: { email: { [Op.iLike]: `%${search}%` } },
          include: [
            {
              model: models.ServiceTypes,
              as: "service_type",
              attributes: ["id", "type_name"],
            },
          ],
          order: [["createdAt", "DESC"]],
        });
        return res.json({ success: true, data: enquiries });
      }

      const cacheKey = "ServiceEnquiries";
      const cachedData = await CacheService.get(cacheKey);

      if (cachedData) {
        return res.json({ success: true, data: JSON.parse(cachedData) });
      }

      const enquiries = await ServiceEnquiries.findAll({
        include: [
          {
            model: models.ServiceTypes,
            as: "service_type",
            attributes: ["id", "type_name"],
          },
        ],
        order: [["createdAt", "DESC"]],
      });

      await CacheService.set(cacheKey, JSON.stringify(enquiries), 3600);
      res.json({ success: true, data: enquiries });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const cacheKey = `ServiceEnquiry_${id}`;
      const cachedData = await CacheService.get(cacheKey);

      if (cachedData) {
        return res.json({ success: true, data: JSON.parse(cachedData) });
      }

      const enquiry = await ServiceEnquiries.findByPk(id);
      if (!enquiry) {
        throw new CustomError("Service Enquiry not found", 404);
      }

      await CacheService.set(cacheKey, JSON.stringify(enquiry), 3600);
      res.json({ success: true, data: enquiry });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const enquiry = await ServiceEnquiries.findByPk(id);

      if (!enquiry) {
        throw new CustomError("Service Enquiry not found", 404);
      }

      await enquiry.update(req.body);
      await CacheService.invalidate("ServiceEnquiries");
      await CacheService.invalidate(`ServiceEnquiry_${id}`);

      Logger.info(`Service Enquiry ID ${id} updated`);
      res.json({ success: true, data: enquiry, message: "Service Enquiry updated" });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      const enquiry = await ServiceEnquiries.findByPk(id);

      if (!enquiry) {
        throw new CustomError("Service Enquiry not found", 404);
      }

      await enquiry.destroy();
      await CacheService.invalidate("ServiceEnquiries");
      await CacheService.invalidate(`ServiceEnquiry_${id}`);

      Logger.info(`Service Enquiry ID ${id} deleted`);
      res.json({ success: true, message: "Service Enquiry deleted", data: id });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ServiceEnquiriesController;