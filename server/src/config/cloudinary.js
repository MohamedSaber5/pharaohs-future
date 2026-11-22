import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import path from "path";
import AppError from "../utils/AppError.js";

// ── 1. Configure Cloudinary SDK v2 ───────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
});

// ── 2. Custom Multer Storage Engine using Cloudinary upload_stream ───────────
class CloudinaryCustomStorage {
  constructor(options = {}) {
    this.folder = options.folder || "pharaohs-future";
    this.transformation = options.transformation || [
      { quality: "auto", fetch_format: "auto" },
    ];
  }

  _handleFile(req, file, cb) {
    const folder = typeof this.folder === "function" ? this.folder(req, file) : this.folder;

    // Clean original filename without extension for readable public_id
    const ext = path.extname(file.originalname || "").toLowerCase();
    const cleanBase = path
      .basename(file.originalname || "image", ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 40);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    const publicId = `${cleanBase ? cleanBase + "-" : ""}${uniqueSuffix}`;

    const uploadOptions = {
      folder,
      public_id: publicId,
      resource_type: "image",
      transformation: this.transformation,
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          return cb(error);
        }

        // Return standardized file properties:
        // file.path      = secure_url
        // file.filename  = public_id
        // file.public_id = public_id
        cb(null, {
          path:          result.secure_url,
          filename:      result.public_id,
          public_id:     result.public_id,
          secure_url:    result.secure_url,
          url:           result.url,
          format:        result.format,
          bytes:         result.bytes,
          size:          result.bytes,
          width:         result.width,
          height:        result.height,
          resource_type: result.resource_type,
        });
      }
    );

    file.stream.on("error", (err) => {
      uploadStream.destroy(err);
      cb(err);
    });

    file.stream.pipe(uploadStream);
  }

  _removeFile(req, file, cb) {
    const publicId = file?.public_id || file?.filename;
    if (publicId) {
      cloudinary.uploader.destroy(publicId, (err) => {
        cb(err);
      });
    } else {
      cb(null);
    }
  }
}

// ── 3. Shared File Filter (JPG, JPEG, PNG, WEBP) ──────────────────────────────
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

const imageFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname || "").toLowerCase();
  const mime = (file.mimetype || "").toLowerCase();

  if (ALLOWED_MIME_TYPES.includes(mime) || ALLOWED_EXTENSIONS.includes(ext)) {
    cb(null, true);
  } else {
    cb(new AppError("يسمح فقط برفع ملفات الصور بصيغة (JPG, JPEG, PNG, WEBP)", 400), false);
  }
};

// ── 4. Upload Middlewares ─────────────────────────────────────────────────────

// 4.1 Project Images (max 15 images, 10MB each)
export const uploadProjectImages = multer({
  storage: new CloudinaryCustomStorage({
    folder: "pharaohs-future/projects",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).array("images", 15);

// 4.2 Unit Images (max 15 images, 10MB each)
export const uploadUnitImages = multer({
  storage: new CloudinaryCustomStorage({
    folder: "pharaohs-future/units",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).array("images", 15);

// 4.3 About Page Image (single image, max 8MB)
export const uploadAboutImage = multer({
  storage: new CloudinaryCustomStorage({
    folder: "pharaohs-future/about",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB
}).single("image");

// ── 5. Helper: Extract public_id and delete image from Cloudinary ─────────────
export const extractPublicId = (input) => {
  if (!input || typeof input !== "string") return null;
  const str = input.trim();
  if (!str) return null;

  // If local /uploads path or local assets, not a Cloudinary asset
  if (str.startsWith("/uploads/") || str.startsWith("uploads/")) {
    return null;
  }

  // If already a public_id (doesn't start with http:// or https://)
  if (!str.startsWith("http://") && !str.startsWith("https://")) {
    return str.replace(/\.[a-zA-Z0-9]+$/, "");
  }

  // If external non-Cloudinary URL (e.g. Unsplash, Google)
  if (!str.includes("cloudinary.com")) {
    return null;
  }

  const uploadIndex = str.indexOf("/upload/");
  if (uploadIndex === -1) return null;

  let afterUpload = str.substring(uploadIndex + "/upload/".length);

  // If version tag exists (v123456789/), strip everything up to and including the version
  const versionMatch = afterUpload.match(/(?:^|\/)(v\d+)\/(.+)$/);
  if (versionMatch) {
    afterUpload = versionMatch[2];
  } else {
    // If no version tag, check if known folder prefix exists
    const folderIndex = afterUpload.indexOf("pharaohs-future/");
    if (folderIndex !== -1) {
      afterUpload = afterUpload.substring(folderIndex);
    } else {
      // If transformations exist before the public_id, strip them
      const segments = afterUpload.split("/");
      while (segments.length > 1 && (segments[0].includes(",") || segments[0].includes("_"))) {
        segments.shift();
      }
      afterUpload = segments.join("/");
    }
  }

  return afterUpload.replace(/\.[a-zA-Z0-9]+$/, "");
};

/**
 * Delete image from Cloudinary by URL or public_id
 * Gracefully handles legacy local paths and non-Cloudinary URLs.
 */
export const deleteCloudinaryImage = async (imageOrPublicId) => {
  if (!imageOrPublicId) {
    return { success: false, message: "لم يتم تمرير معرف الصورة" };
  }

  const publicId = extractPublicId(imageOrPublicId);
  if (!publicId) {
    // Old local image or external non-Cloudinary URL - safe skip
    return { success: false, message: "ليست صورة Cloudinary صالحة للحذف" };
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return {
      success: result.result === "ok",
      result: result.result,
      publicId,
    };
  } catch (err) {
    console.error("Cloudinary delete error:", err?.message || err);
    return { success: false, error: err?.message || err };
  }
};

export default cloudinary;
