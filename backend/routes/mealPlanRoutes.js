
import express from "express";

import {
    addMealPlan,
    getMealPlans,
    getMealPlansByDate,
    updateMealPlan,
    deleteMealPlan
} from "../controllers/mealPlanController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all meal planner routes
router.use(authMiddleware);

// Add a meal
router.post("/", addMealPlan);

// Get all meal plans
router.get("/", getMealPlans);

// Get meal plans for a specific date
router.get("/date/:date", getMealPlansByDate);

// Update a meal
router.put("/:id", updateMealPlan);

// Delete a meal
router.delete("/:id", deleteMealPlan);

export default router;
