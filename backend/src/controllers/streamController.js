import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getAllowedHosts = () =>
  (process.env.ALLOWED_STREAM_HOSTS || "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);

const isStreamHostAllowed = (host) => {
  const allowedHosts = getAllowedHosts();
  return allowedHosts.length === 0 || allowedHosts.includes(host.toLowerCase());
};

export const proxyStream = asyncHandler(async (req, res) => {
  const streamUrl = req.query.url;

  if (!streamUrl) {
    throw new ApiError(400, "Stream URL is required");
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(streamUrl);
  } catch {
    throw new ApiError(400, "Stream URL must be a valid URL");
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new ApiError(400, "Only HTTP and HTTPS streams are supported");
  }

  if (!isStreamHostAllowed(parsedUrl.hostname)) {
    throw new ApiError(403, `Stream host ${parsedUrl.hostname} is not allowed`);
  }

  let upstream;
  try {
    upstream = await fetch(parsedUrl.href);
  } catch (error) {
    throw new ApiError(502, `Unable to connect to ESP32-CAM stream: ${error.message}`);
  }

  if (!upstream.ok || !upstream.body) {
    throw new ApiError(502, "Unable to connect to ESP32-CAM stream");
  }

  const origin = req.get("origin");

  res.setHeader("Content-Type", upstream.headers.get("content-type") || "multipart/x-mixed-replace");
  res.setHeader("Cache-Control", "no-store");
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  // Convert the Web ReadableStream returned by fetch into the Express response.
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
});
