import { ApiError } from "../utils/ApiError.js";

const productIdPattern = /^[A-Z0-9-]{3,32}$/;

export const normalizeProductPayload = (payload, isUpdate = false) => {
  const product = {};
  const errors = {};

  if (!isUpdate || payload.productId !== undefined) {
    const productId = String(payload.productId || "").trim().toUpperCase();
    if (!productIdPattern.test(productId)) {
      errors.productId = "Product ID must be 3-32 uppercase letters, numbers, or hyphens.";
    } else {
      product.productId = productId;
    }
  }

  if (!isUpdate || payload.name !== undefined) {
    const name = String(payload.name || "").trim();
    if (name.length < 2 || name.length > 120) {
      errors.name = "Name must be between 2 and 120 characters.";
    } else {
      product.name = name;
    }
  }

  if (!isUpdate || payload.price !== undefined) {
    const price = Number(payload.price);
    if (!Number.isFinite(price) || price < 0) {
      errors.price = "Price must be a valid positive number.";
    } else {
      product.price = price;
    }
  }

  if (!isUpdate || payload.expiryDate !== undefined) {
    const expiryDate = new Date(payload.expiryDate);
    if (Number.isNaN(expiryDate.getTime())) {
      errors.expiryDate = "Expiry date must be a valid date.";
    } else {
      product.expiryDate = expiryDate;
    }
  }

  if (!isUpdate || payload.stock !== undefined) {
    const stock = Number(payload.stock);
    if (!Number.isInteger(stock) || stock < 0) {
      errors.stock = "Stock must be a non-negative whole number.";
    } else {
      product.stock = stock;
    }
  }

  if (payload.image !== undefined) {
    product.image = String(payload.image || "").trim();
  }

  if (Object.keys(errors).length > 0) {
    throw new ApiError(400, "Product validation failed", errors);
  }

  return product;
};
