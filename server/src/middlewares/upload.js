/**
 * upload.js — Re-exports all upload middlewares and helpers from AWS S3 configuration.
 * All uploads stream directly to AWS S3 bucket in eu-north-1.
 */
export {
  uploadProjectImages,
  uploadUnitImages,
  uploadAboutImage,
  deleteS3Image,
  deleteCloudinaryImage,
  extractS3Key,
  extractPublicId,
  default as s3Client,
} from "../config/s3.js";
