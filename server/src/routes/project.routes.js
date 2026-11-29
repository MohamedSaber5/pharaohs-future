import { Router } from "express";
import { getAllProjects, getProject } from "../controllers/project.controller.js";

const router = Router();

// Public
router.get("/", getAllProjects);
router.get("/:id", getProject);

export default router;
