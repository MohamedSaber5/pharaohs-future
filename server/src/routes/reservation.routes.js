import { Router } from "express";
import { body } from "express-validator";
import { protect, optionalProtect } from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validate.js";
import {
  createReservation,
  getMyReservations,
} from "../controllers/reservation.controller.js";

const router = Router();

const createReservationValidation = [
  body("unitId")
    .optional({ nullable: true, checkFalsy: true })
    .isMongoId().withMessage("معرف الوحدة غير صحيح"),
  body("projectId")
    .optional({ nullable: true, checkFalsy: true })
    .isMongoId().withMessage("معرف المشروع غير صحيح"),
  body("unitType")
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 60 }).withMessage("نوع الوحدة غير صحيح"),
  body("clientName")
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 80 }).withMessage("الاسم يجب أن يكون بين حرفين و 80 حرفاً"),
  body("clientPhone")
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ min: 8, max: 20 }).withMessage("رقم الهاتف غير صحيح"),
];

// Public / Authenticated client interest registration
router.post("/", optionalProtect, createReservationValidation, validate, createReservation);

// Authenticated client's own registered interests
router.get("/my", protect, getMyReservations);

export default router;
