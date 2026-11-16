import { Router } from "express";
import { protect, restrictTo } from "../middlewares/auth.middleware.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import multer from "multer";
import {
  getUsers,
  updateUserRole,
  updateUserWhatsapp,
  deactivateUser,
  getEmployeesRotation,
  updateEmployeeRotation,
  reorderEmployeesRotation,
  getSiteSettings,
  updateSiteSettings,
} from "../controllers/admin.controller.js";

import { body } from "express-validator";
import validate from "../middlewares/validate.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// About page images upload storage
const aboutDir = path.resolve(__dirname, "../../uploads/about");
if (!fs.existsSync(aboutDir)) fs.mkdirSync(aboutDir, { recursive: true });

const aboutStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, aboutDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `about-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
  },
});

const uploadAbout = multer({
  storage: aboutStorage,
  fileFilter: (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".webp"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error("يسمح فقط بصيغ JPG, PNG, WEBP"), false);
  },
  limits: { fileSize: 8 * 1024 * 1024 },
});

const router = Router();
router.use(protect, restrictTo("admin"));

const whatsappValidation = [
  body("whatsapp")
    .optional({ checkFalsy: true })
    .trim()
    .matches(/^(010|011|012|015)\d{8}$/)
    .withMessage("رقم الواتساب يجب أن يتكون من 11 رقماً ويبدأ بـ (010 أو 011 أو 012 أو 015)"),
];

router.get("/users",                 getUsers);
router.patch("/users/:id/role",      updateUserRole);
router.patch("/users/:id/whatsapp",  whatsappValidation, validate, updateUserWhatsapp);
router.delete("/users/:id",          deactivateUser);

// Employee Rotation
router.get("/employees/rotation",             getEmployeesRotation);
router.patch("/employees/:id/rotation",       updateEmployeeRotation);
router.post("/employees/rotation/reorder",     reorderEmployeesRotation);

// Site Settings
router.get("/settings",  getSiteSettings);
router.patch("/settings", updateSiteSettings);

// About Page - Upload leader/team image
router.post("/about/upload-image", uploadAbout.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "لم يتم رفع أي ملف" });
  const imageUrl = `/uploads/about/${req.file.filename}`;
  res.json({ success: true, data: { imageUrl } });
});

export default router;
