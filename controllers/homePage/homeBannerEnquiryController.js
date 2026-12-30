const { Op } = require("sequelize");
const { models } = require("../../models/index");
const CustomError = require("../../utils/customError");
const Logger = require("../../services/logger");
const CacheService = require("../../services/cacheService");
const { adminBannerEnquiryMail } = require("../../services/emailService");

const HomeBannerEnquiry = models.HomeBannerEnquiry;

class HomeBannerEnquiryController {
  // Banner form dropdown: active states, A to Z
  static async getStates(req, res, next) {
    try {
      const cacheKey = "homeBannerStates";
      const cachedData = await CacheService.get(cacheKey);

      if (cachedData) {
        return res.json({ success: true, data: JSON.parse(cachedData) });
      }

      const states = await models.CareerStates.findAll({
        where: { is_active: true },
        attributes: ["id", "state_name"],
      });
      // Sorted here: the database collation ignores spaces (Uttarakhand before Uttar Pradesh)
      states.sort((a, b) => a.state_name.localeCompare(b.state_name));

      await CacheService.set(cacheKey, JSON.stringify(states), 3600);
      res.json({ success: true, data: states });
    } catch (error) {
      next(error);
    }
  }

  static async create(req, res, next) {
    try {
      const { name, phone, state_id, pincode } = req.body;

      const state = await models.CareerStates.findOne({ where: { id: state_id, is_active: true } });
      if (!state) {
        throw new CustomError("Selected state is not available", 400);
      }

      const enquiry = await HomeBannerEnquiry.create({ name, phone, state_id: state.id, pincode: pincode || null });

      // Admin notification (fire-and-forget)
      adminBannerEnquiryMail(enquiry.toJSON(), state.state_name).catch((err) =>
        Logger.error(`Admin banner enquiry mail failed: ${err.message || err}`)
      );

      Logger.info("New Home Banner Enquiry created");
      res.status(201).json({ success: true, data: enquiry, message: "Enquiry submitted" });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
      const offset = (page - 1) * limit;
      const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

      const where = search
        ? { [Op.or]: [{ name: { [Op.iLike]: `%${search}%` } }, { phone: { [Op.iLike]: `%${search}%` } }] }
        : {};

      const { count, rows } = await HomeBannerEnquiry.findAndCountAll({
        where,
        include: [{ model: models.CareerStates, as: "state", attributes: ["id", "state_name"] }],
        order: [["createdAt", "DESC"]],
        limit,
        offset,
      });

      const totalPages = Math.ceil(count / limit);
      res.json({
        success: true,
        data: rows,
        total: count,
        pagination: {
          page,
          totalPages,
          limit,
          offset,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = HomeBannerEnquiryController;
