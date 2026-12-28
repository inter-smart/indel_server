const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const { validateJobs, validateJobsUpdate } = require("../../utils/validator");
const validateMiddleware = require("../../middlewares/validateMiddleware");
const JobsController = require("../../controllers/career/jobsController");

// Job list and detail are public (website). Export and reorder are admin actions.
const staffOnly = authMiddleware(["admin", "hr", "hr-executive", "hr_assistant", "manager"]);

router.get("/dropdowns", JobsController.getDropdowns);
router.get("/", JobsController.getAll);
router.get("/filtered", JobsController.getAllFiltered);
router.get("/export", staffOnly, JobsController.exportAllJobs);
router.get("/:id", JobsController.getById);
router.get("/:id/dropdowns", JobsController.getJobDropdowns);
router.get("/:id/locations/by_state", JobsController.getJobLocationsByState);
router.put("/order", staffOnly, JobsController.updateOrder);

router.use(authMiddleware(["admin", "hr", "hr_assistant", "manager"])); // Protect routes for
router.post("/", validateJobs, validateMiddleware, JobsController.create);
router.put("/:id", validateJobsUpdate, validateMiddleware, JobsController.update);
router.delete("/:id", JobsController.delete);

module.exports = router;
