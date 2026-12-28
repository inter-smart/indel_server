const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const validateMiddleware = require("../../middlewares/validateMiddleware");
const ServiceEnquiriesController = require("../../controllers/serviceEnquiries/serviceEnquiries");
const { validateServiceEnquiry, validateServiceEnquiryUpdate } = require("../../utils/validator");

// Public: website enquiry form submission
router.post("/", validateServiceEnquiry, validateMiddleware, ServiceEnquiriesController.create);

// Everything below holds customer PII and requires an authenticated staff user
router.use(authMiddleware(["admin", "hr", "hr-executive", "manager"]));

router.get("/", ServiceEnquiriesController.getAll);
router.get("/:id", ServiceEnquiriesController.getById);

router.put("/:id", validateServiceEnquiryUpdate, validateMiddleware, ServiceEnquiriesController.update);
router.delete("/:id", ServiceEnquiriesController.delete);

module.exports = router;
