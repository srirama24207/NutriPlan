
import express from "express";

import {
    askNutritionAssistant
} from "../controllers/aiController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Require login to use the AI assistant
router.use(authMiddleware);

// Ask the AI assistant
router.post("/ask", askNutritionAssistant);

export default router;
