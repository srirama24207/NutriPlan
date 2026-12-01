
import mongoose from "mongoose";

const mealPlanSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: String,
            required: true
        },

        mealType: {
            type: String,
            enum: ["breakfast", "lunch", "dinner", "snack"],
            required: true
        },

        recipeId: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        servings: {
            type: Number,
            default: 1,
            min: 1
        }
    },
    { timestamps: true }
);

// Helps retrieve a user's plans by date
mealPlanSchema.index({ user: 1, date: 1 });

const MealPlan = mongoose.model("MealPlan", mealPlanSchema);

export default MealPlan;
