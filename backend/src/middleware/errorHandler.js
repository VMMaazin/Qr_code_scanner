export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || (error.name === "ValidationError" ? 400 : 500);
  const payload = {
    success: false,
    message: statusCode === 500 ? "Internal server error" : error.message,
  };

  if (error.details) {
    payload.details = error.details;
  }

  if (error.code === 11000) {
    payload.message = "Product ID already exists";
    return res.status(409).json(payload);
  }

  if (process.env.NODE_ENV !== "production") {
    payload.stack = error.stack;
  }

  res.status(statusCode).json(payload);
};
