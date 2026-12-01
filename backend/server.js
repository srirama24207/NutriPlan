

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import favouriteRoutes from "./routes/favouriteRoutes.js";
import mealPlanRoutes from "./routes/mealPlanRoutes.js";
import shoppingListRoutes from "./routes/shoppingListRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import nutritionRoutes from "./routes/nutritionRoutes.js";
import preferencesRoutes from "./routes/preferencesRoutes.js";

import "dotenv/config";

const app = express();
// Middleware
app.use(cors());
app.use(express.json());
//Routes
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/favourites", favouriteRoutes);
app.use("/api/meal-plans", mealPlanRoutes);
app.use("/api/shopping-list", shoppingListRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/preferences", preferencesRoutes);

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to NutriPlan API!",
        status: "Backend is running successfully"
    });
});

// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`NutriPlan server running on port ${PORT}`);
    });
};

startServer();
