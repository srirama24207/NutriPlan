
import Favourite from "../models/Favourite.js";

// Save a recipe to favourites
export const addFavourite = async (req, res) => {
    try {
        const { recipeId, title, image } = req.body;

        if (!recipeId || !title) {
            return res.status(400).json({
                message: "Recipe ID and title are required"
            });
        }

        const favourite = await Favourite.create({
            user: req.userId,
            recipeId,
            title,
            image: image || ""
        });

        res.status(201).json({
            message: "Recipe added to favourites",
            favourite
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Recipe already exists in favourites"
            });
        }

        res.status(500).json({
            message: "Unable to add favourite"
        });
    }
};


// Get logged-in user's favourite recipes
export const getFavourites = async (req, res) => {
    try {
        const favourites = await Favourite.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Favourites fetched successfully",
            favourites
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch favourites"
        });
    }
};


// Remove a recipe from favourites
export const removeFavourite = async (req, res) => {
    try {
        const { recipeId } = req.params;

        if (!/^\d+$/.test(recipeId)) {
            return res.status(400).json({
                message: "Invalid recipe ID"
            });
        }

        const favourite = await Favourite.findOneAndDelete({
            user: req.userId,
            recipeId: Number(recipeId)
        });

        if (!favourite) {
            return res.status(404).json({
                message: "Favourite recipe not found"
            });
        }

        res.status(200).json({
            message: "Recipe removed from favourites"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to remove favourite"
        });
    }
};
