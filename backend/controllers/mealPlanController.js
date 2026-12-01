
import MealPlan from "../models/MealPlan.js";

// Add a recipe to the meal plan
export const addMealPlan = async (req, res) => {
    try {
        const {
            date,
            mealType,
            recipeId,
            title,
            image,
            servings
        } = req.body;

        if (!date || !mealType || !recipeId || !title) {
            return res.status(400).json({
                message: "Date, meal type, recipe ID and title are required"
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            Number.isNaN(Date.parse(date))) {
            return res.status(400).json({
                message: "Date must be in YYYY-MM-DD format"
            });
        }

        if (!["breakfast", "lunch", "dinner", "snack"].includes(mealType)) {
            return res.status(400).json({
                message: "Invalid meal type"
            });
        }

        if (!Number.isInteger(Number(recipeId)) || Number(recipeId) <= 0) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const mealPlan = await MealPlan.create({
            user: req.userId,
            date,
            mealType,
            recipeId: Number(recipeId),
            title,
            image: image || "",
            servings: servings || 1
        });

        res.status(201).json({
            message: "Meal added to planner successfully",
            mealPlan
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add meal plan"
        });
    }
};


// Get all planned meals
export const getMealPlans = async (req, res) => {
    try {
        const mealPlans = await MealPlan.find({
            user: req.userId
        }).sort({ date: 1, mealType: 1 });

        res.status(200).json({
            message: "Meal plans fetched successfully",
            mealPlans
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch meal plans"
        });
    }
};


// Get meals for a specific date
export const getMealPlansByDate = async (req, res) => {
    try {
        const { date } = req.params;

        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            Number.isNaN(Date.parse(date))) {
            return res.status(400).json({
                message: "Invalid date format"
            });
        }

        const mealPlans = await MealPlan.find({
            user: req.userId,
            date
        }).sort({ mealType: 1 });

        res.status(200).json({
            message: "Meal plans fetched successfully",
            mealPlans
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch meal plans"
        });
    }
};


// Update a planned meal
export const updateMealPlan = async (req, res) => {
    try {
        const { id } = req.params;
        const allowedFields = [
            "date",
            "mealType",
            "recipeId",
            "title",
            "image",
            "servings"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        if (updates.date !== undefined &&
            (!/^\d{4}-\d{2}-\d{2}$/.test(updates.date) ||
             Number.isNaN(Date.parse(updates.date)))) {
            return res.status(400).json({
                message: "Invalid date format"
            });
        }

        if (updates.mealType !== undefined &&
            !["breakfast", "lunch", "dinner", "snack"].includes(updates.mealType)) {
            return res.status(400).json({
                message: "Invalid meal type"
            });
        }

        if (updates.recipeId !== undefined) {
            if (!Number.isInteger(Number(updates.recipeId)) ||
                Number(updates.recipeId) <= 0) {
                return res.status(400).json({
                    message: "Invalid recipe ID"
                });
            }
            updates.recipeId = Number(updates.recipeId);
        }

        if (updates.servings !== undefined) {
            if (!Number.isInteger(Number(updates.servings)) ||
                Number(updates.servings) < 1) {
                return res.status(400).json({
                    message: "Servings must be a positive whole number"
                });
            }
            updates.servings = Number(updates.servings);
        }

        const mealPlan = await MealPlan.findOneAndUpdate(
            { _id: id, user: req.userId },
            updates,
            { new: true, runValidators: true }
        );

        if (!mealPlan) {
            return res.status(404).json({
                message: "Meal plan not found"
            });
        }

        res.status(200).json({
            message: "Meal plan updated successfully",
            mealPlan
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update meal plan"
        });
    }
};


// Delete a planned meal
export const deleteMealPlan = async (req, res) => {
    try {
        const { id } = req.params;

        const mealPlan = await MealPlan.findOneAndDelete({
            _id: id,
            user: req.userId
        });

        if (!mealPlan) {
            return res.status(404).json({
                message: "Meal plan not found"
            });
        }

        res.status(200).json({
            message: "Meal plan deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete meal plan"
        });
    }
};
