/**
 * upload.js — Re-exports all upload middlewares and helpers from the Cloudinary configuration.
 * Maintained for backward compatibility across all existing routes and controllers.
 */
export {
  uploadProjectImages,
  uploadUnitImages,
  uploadAboutImage,
  deleteCloudinaryImage,
  extractPublicId,
  default as cloudinary,
} from "../config/cloudinary.js";
