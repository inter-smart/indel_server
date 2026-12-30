const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const HomeBannerEnquiryController = require("../../controllers/homePage/homeBannerEnquiryController");

// Listing holds customer PII
router.get("/", authMiddleware(["admin", "manager"]), HomeBannerEnquiryController.getAll);

module.exports = router;
