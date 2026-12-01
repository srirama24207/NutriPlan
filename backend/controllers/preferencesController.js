
import User from "../models/User.js";

// Get user preferences
export const getPreferences = async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select("dietaryPreference allergies");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Preferences fetched successfully",
            preferences: {
                dietaryPreference: user.dietaryPreference,
                allergies: user.allergies
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch preferences"
        });
    }
};


// Update user preferences
export const updatePreferences = async (req, res) => {
    try {
        const { dietaryPreference, allergies } = req.body;

        const allowedPreferences = [
            "vegetarian",
            "non-vegetarian",
            "vegan",
            "eggetarian"
        ];

        if (
            dietaryPreference !== undefined &&
            !allowedPreferences.includes(dietaryPreference)
        ) {
            return res.status(400).json({
                message: "Invalid dietary preference"
            });
        }

        if (
            allergies !== undefined &&
            (!Array.isArray(allergies) ||
                !allergies.every(item =>
                    typeof item === "string" && item.trim()
                ))
        ) {
            return res.status(400).json({
                message: "Allergies must be an array of valid names"
            });
        }

        const updates = {};

        if (dietaryPreference !== undefined) {
            updates.dietaryPreference = dietaryPreference;
        }

        if (allergies !== undefined) {
            updates.allergies = [
                ...new Set(allergies.map(item => item.trim()))
            ];
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No preferences provided for update"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("dietaryPreference allergies");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Preferences updated successfully",
            preferences: {
                dietaryPreference: user.dietaryPreference,
                allergies: user.allergies
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update preferences"
        });
    }
};
