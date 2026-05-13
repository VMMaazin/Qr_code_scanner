const defaultOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];

export const corsOptions = {
  origin(origin, callback) {
    const configuredOrigins = process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(",").map((item) => item.trim())
      : defaultOrigins;

    if (!origin || configuredOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    const error = new Error(`CORS blocked origin: ${origin}`);
    error.statusCode = 403;
    callback(error);
  },
  credentials: true,
};
