const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const validateMiddleware = require("../../middlewares/validateMiddleware");
const { validateApplicants, validateApplicantsUpdate } = require("../../utils/validator");
const ApplicantsController = require("../../controllers/career/applicantsController");

// Applicant data contains PII - every route requires an authenticated staff user.
// (Auth must stay above the routes: Express runs them in order.)
router.use(authMiddleware(["admin", "hr", "hr-executive", "manager"]));

router.get("/", ApplicantsController.getAll);
router.get("/:id", ApplicantsController.getById);

router.post("/", validateApplicants, validateMiddleware, ApplicantsController.create);
router.put("/:id", validateApplicantsUpdate, validateMiddleware, ApplicantsController.update);
router.delete("/:id", authMiddleware(["admin"]), ApplicantsController.delete);

module.exports = router;
