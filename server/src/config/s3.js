import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import multer from "multer";
import path from "path";
import AppError from "../utils/AppError.js";

// ── 1. Configure AWS S3 Client ───────────────────────────────────────────────
export const s3Client = new S3Client({
  region: process.env.AWS_REGION || "eu-north-1",
  credentials: {
    accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || "pharaohs-future-media-506318770844";
const REGION      = process.env.AWS_REGION || "eu-north-1";

// ── 2. Custom Multer Storage Engine using AWS S3 Stream Upload ───────────────
class S3CustomStorage {
  constructor(options = {}) {
    this.folder = options.folder || "pharaohs-future";
    this.bucket = options.bucket || BUCKET_NAME;
  }

  async _handleFile(req, file, cb) {
    try {
      const folder = typeof this.folder === "function" ? this.folder(req, file) : this.folder;

      // Clean original filename without extension for readable S3 key
      const ext = path.extname(file.originalname || "").toLowerCase();
      const cleanBase = path
        .basename(file.originalname || "image", ext)
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .slice(0, 40);
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
      const key = `${folder}/${cleanBase ? cleanBase + "-" : ""}${uniqueSuffix}${ext}`;

      // Upload stream directly to S3
      const parallelUpload = new Upload({
        client: s3Client,
        params: {
          Bucket:      this.bucket,
          Key:         key,
          Body:        file.stream,
          ContentType: file.mimetype || "image/jpeg",
        },
      });

      await parallelUpload.done();

      // Standard public S3 URL
      const publicUrl = `https://${this.bucket}.s3.${REGION}.amazonaws.com/${key}`;

      cb(null, {
        path:       publicUrl,
        filename:   key,
        public_id:  key,
        key:        key,
        url:        publicUrl,
        secure_url: publicUrl,
        location:   publicUrl,
        bucket:     this.bucket,
        size:       file.size,
      });
    } catch (error) {
      cb(error);
    }
  }

  async _removeFile(req, file, cb) {
    try {
      const key = file?.key || file?.filename || file?.public_id;
      if (key) {
        await s3Client.send(new DeleteObjectCommand({
          Bucket: this.bucket,
          Key: key,
        }));
      }
      cb(null);
    } catch (err) {
      cb(err);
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
  storage: new S3CustomStorage({
    folder: "pharaohs-future/projects",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).array("images", 15);

// 4.2 Unit Images (max 15 images, 10MB each)
export const uploadUnitImages = multer({
  storage: new S3CustomStorage({
    folder: "pharaohs-future/units",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).array("images", 15);

// 4.3 About Page Image (single image, max 8MB)
export const uploadAboutImage = multer({
  storage: new S3CustomStorage({
    folder: "pharaohs-future/about",
  }),
  fileFilter: imageFilter,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB
}).single("image");

// ── 5. Helper: Extract key and delete image from S3 ───────────────────────────
export const extractS3Key = (input) => {
  if (!input || typeof input !== "string") return null;
  const str = input.trim();
  if (!str) return null;

  // If local /uploads path, skip
  if (str.startsWith("/uploads/") || str.startsWith("uploads/")) {
    return null;
  }

  // If already an S3 key (doesn't start with http:// or https://)
  if (!str.startsWith("http://") && !str.startsWith("https://")) {
    return str;
  }

  // If S3 URL format: https://<bucket>.s3.<region>.amazonaws.com/<key>
  if (str.includes(".amazonaws.com/")) {
    const afterDomain = str.split(".amazonaws.com/")[1];
    return afterDomain ? decodeURIComponent(afterDomain.split("?")[0]) : null;
  }

  return null;
};

/**
 * Delete image from AWS S3 by URL or key
 */
export const deleteS3Image = async (imageOrKey) => {
  if (!imageOrKey) {
    return { success: false, message: "لم يتم تمرير معرف الصورة" };
  }

  const key = extractS3Key(imageOrKey);
  if (!key) {
    return { success: false, message: "ليست صورة S3 صالحة للحذف" };
  }

  try {
    await s3Client.send(new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    }));
    return { success: true, key };
  } catch (err) {
    console.error("S3 delete error:", err?.message || err);
    return { success: false, error: err?.message || err };
  }
};

// Aliases for full backwards compatibility
export const deleteCloudinaryImage = deleteS3Image;
export const extractPublicId = extractS3Key;

export default s3Client;
