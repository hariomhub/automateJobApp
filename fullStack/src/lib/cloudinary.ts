import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUD_NAME || "";
const apiKey = process.env.CLOUD_API_KEY || "";
const apiSecret = process.env.CLOUD_API_SECRET || "";

// Only configure if all values exist
if (cloudName && apiKey && apiSecret) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
} else {
  console.warn("⚠️ Cloudinary not fully configured — resume upload disabled.");
}

// Export either configured cloudinary or null (so route can check)
export default (cloudName && apiKey && apiSecret) ? cloudinary : null;
