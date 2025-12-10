import express from "express"
import {
  createGame,
  getGames,
  getGameById,
  updateGame,
  deleteGame
} from "../controllers/gameController.js"

import { protect } from "../middleware/authMiddleware.js"
import { adminOnly } from "../middleware/adminMiddleware.js"

const router = express.Router()

// ✅ Público
router.get("/", getGames)
router.get("/:id", getGameById)

// ✅ SOLO ADMIN
router.post("/", protect, adminOnly, createGame)
router.put("/:id", protect, adminOnly, updateGame)
router.delete("/:id", protect, adminOnly, deleteGame)

export default router