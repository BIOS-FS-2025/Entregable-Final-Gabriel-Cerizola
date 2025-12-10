import express from "express";
import {
  getGuides,
  createGuide,
  updateGuide,
  deleteGuide
} from "../controllers/guideController.js";

const router = express.Router();

// Rutas sin autorización
router.get("/", getGuides);
router.post("/", createGuide);
router.put("/:id", updateGuide);
router.delete("/:id", deleteGuide);

export default router;