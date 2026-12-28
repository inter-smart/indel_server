const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const validateMiddleware = require("../../middlewares/validateMiddleware");
const GeneralApplicationsController = require("../../controllers/career/generalApplicationController");
const { validateGeneralApplications, validateGeneralApplicationsUpdate } = require("../../utils/validator");

// Applicant data contains PII - every route requires an authenticated staff user.
router.use(authMiddleware(["admin", "hr", "hr-executive", "manager"]));

router.get("/", GeneralApplicationsController.getAll);
router.get("/:id", GeneralApplicationsController.getById);
router.post("/", validateGeneralApplications, validateMiddleware, GeneralApplicationsController.create);
router.put("/:id", validateGeneralApplicationsUpdate, validateMiddleware, GeneralApplicationsController.update);
router.delete("/:id", authMiddleware(["admin"]), GeneralApplicationsController.delete);

module.exports = router;
