import { Router } from "express";
import { optionalProtect, protect } from "../middlewares/auth.middleware.js";
import { registerInterestLead, getMyInterests } from "../controllers/lead.controller.js";

const router = Router();

router.post("/interest", optionalProtect, registerInterestLead);
router.get("/my", protect, getMyInterests);

export default router;
