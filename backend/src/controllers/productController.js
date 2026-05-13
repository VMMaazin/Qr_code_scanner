import Product from "../models/Product.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { normalizeProductPayload } from "../validation/productValidation.js";

const getPublicImagePath = (file) => (file ? `/uploads/${file.filename}` : null);

export const getProducts = asyncHandler(async (_req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: products });
});

export const getProductById = asyncHandler(async (req, res) => {
  const productId = req.params.id.trim().toUpperCase();
  const product = await Product.findOne({ productId });

  if (!product) {
    throw new ApiError(404, `No product found for QR code ${productId}`);
  }

  res.status(200).json({ success: true, data: product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const productPayload = normalizeProductPayload(req.body);
  const uploadedImage = getPublicImagePath(req.file);

  if (uploadedImage) {
    productPayload.image = uploadedImage;
  }

  const product = await Product.create(productPayload);
  res.status(201).json({ success: true, message: "Product created", data: product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const currentProductId = req.params.id.trim().toUpperCase();
  const productPayload = normalizeProductPayload(req.body, true);
  const uploadedImage = getPublicImagePath(req.file);

  if (uploadedImage) {
    productPayload.image = uploadedImage;
  }

  const product = await Product.findOneAndUpdate(
    { productId: currentProductId },
    productPayload,
    { new: true, runValidators: true }
  );

  if (!product) {
    throw new ApiError(404, `No product found for ${currentProductId}`);
  }

  res.status(200).json({ success: true, message: "Product updated", data: product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const productId = req.params.id.trim().toUpperCase();
  const product = await Product.findOneAndDelete({ productId });

  if (!product) {
    throw new ApiError(404, `No product found for ${productId}`);
  }

  res.status(200).json({ success: true, message: "Product deleted" });
});
