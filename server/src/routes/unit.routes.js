import { Router } from "express";
import { getAllUnits, getUnit } from "../controllers/unit.controller.js";

const router = Router();

router.get("/", getAllUnits);
router.get("/:id", getUnit);

export default router;
