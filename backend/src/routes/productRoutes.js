import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateProduct,
} from "../controllers/productController.js";
import { uploadProductImage } from "../middleware/upload.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", uploadProductImage.single("image"), createProduct);
router.put("/:id", uploadProductImage.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
