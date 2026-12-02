const express = require("express");
const path = require("path");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const validateMiddleware = require("../../middlewares/validateMiddleware");
const createUploadMiddleware = require("../../middlewares/multerMiddleware");
const { validateFooterContentUpdate } = require("../../utils/validator");
const FooterContentController = require("../../controllers/footer/contentController");

const CustomError = require("../../utils/customError");

const DOCUMENT_FIELD = "document";
const ALLOWED_DOCUMENT_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".csv"];
const DOCUMENT_TYPE_MESSAGE = "Only document files are allowed (PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, CSV). Images and videos are not allowed";

// Only the document field is restricted; the image/icon fields keep their existing behaviour.
const fileFilter = (req, file, cb) => {
  if (file.fieldname !== DOCUMENT_FIELD) return cb(null, true);

  const ext = path.extname(file.originalname || "").toLowerCase();
  const isImageOrVideo = file.mimetype?.startsWith("image/") || file.mimetype?.startsWith("video/");

  if (isImageOrVideo || !ALLOWED_DOCUMENT_EXTENSIONS.includes(ext)) {
    return cb(new CustomError(DOCUMENT_TYPE_MESSAGE, 400));
  }
  cb(null, true);
};

const upload = createUploadMiddleware("footer-content", { fileFilter });
const uploadFields = upload.fields([
  { name: "logo", maxCount: 1 },
  { name: "branch_locator_icon_mobile", maxCount: 1 },
  { name: "branch_locator_icon_web", maxCount: 1 },
  { name: "toll_free_icon_mobile", maxCount: 1 },
  { name: "toll_free_icon_web", maxCount: 1 },
  { name: DOCUMENT_FIELD, maxCount: 1 },
]);

router.get("/", FooterContentController.get);
router.put(
  "/",
  authMiddleware(["admin", "hr", "hr-executive", "manager"]),
  uploadFields,
  validateFooterContentUpdate,
  validateMiddleware,
  FooterContentController.update,
);

module.exports = router;
