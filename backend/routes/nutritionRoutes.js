
import express from "express";

import {
    getRecipeNutrition
} from "../controllers/nutritionController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

// Get nutrition information for a recipe
router.get("/:recipeId", getRecipeNutrition);

export default router;
