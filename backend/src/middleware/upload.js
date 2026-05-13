import path from "path";
import multer from "multer";
import { ApiError } from "../utils/ApiError.js";

const storage = multer.diskStorage({
  destination: "uploads",
  filename(_req, file, callback) {
    const safeName = file.originalname
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .replace(/^-|-$/g, "");
    callback(null, `${Date.now()}-${safeName}`);
  },
});

const fileFilter = (_req, file, callback) => {
  const allowed = [".jpg", ".jpeg", ".png", ".webp"];
  const extension = path.extname(file.originalname).toLowerCase();

  if (!allowed.includes(extension)) {
    callback(new ApiError(400, "Only JPG, PNG, and WEBP images are allowed"));
    return;
  }

  callback(null, true);
};

export const uploadProductImage = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});
