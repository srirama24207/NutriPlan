

import express from "express";

import {
    searchRecipes,
    getRecipeDetails,
    getRecommendedRecipes
} from "../controllers/recipeController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.get(
    "/recommendations",
    authMiddleware,
    getRecommendedRecipes
);
router.get("/search", searchRecipes);
router.get("/:id", getRecipeDetails);
router.get("/recommended", getRecommendedRecipes);

export default router;
