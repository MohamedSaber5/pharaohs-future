import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

// ── Configure Cloudinary SDK ──────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// ── Shared file filter ────────────────────────────────────────────────────────
const imageFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype.toLowerCase())) cb(null, true);
  else cb(new Error("يسمح فقط بصيغ JPG, PNG, WEBP"), false);
};

// ── Project Images ────────────────────────────────────────────────────────────
const projectStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         "pharaohs-future/projects",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  },
});

export const uploadProjectImages = multer({
  storage:   projectStorage,
  fileFilter: imageFilter,
  limits:    { fileSize: 10 * 1024 * 1024 }, // 10 MB
}).array("images", 15);

// ── Unit Images ───────────────────────────────────────────────────────────────
const unitStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         "pharaohs-future/units",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  },
});

export const uploadUnitImages = multer({
  storage:   unitStorage,
  fileFilter: imageFilter,
  limits:    { fileSize: 10 * 1024 * 1024 }, // 10 MB
}).array("images", 15);

// ── About / Leader Images ─────────────────────────────────────────────────────
const aboutStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder:         "pharaohs-future/about",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  },
});

export const uploadAboutImage = multer({
  storage:   aboutStorage,
  fileFilter: imageFilter,
  limits:    { fileSize: 8 * 1024 * 1024 }, // 8 MB
}).single("image");

// ── Helper: delete a Cloudinary asset by its full URL ─────────────────────────
export const deleteCloudinaryImage = async (imageUrl) => {
  if (!imageUrl || !imageUrl.includes("cloudinary.com")) return;
  try {
    // Extract public_id from URL  (everything after /upload/vXXXX/ up to file extension)
    const matches = imageUrl.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-z]+$/i);
    if (matches && matches[1]) {
      await cloudinary.uploader.destroy(matches[1]);
    }
  } catch (err) {
    console.error("Cloudinary delete error:", err.message);
  }
};

export default cloudinary;
