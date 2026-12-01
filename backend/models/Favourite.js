import mongoose from "mongoose";

const favouriteSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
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
        }
    },
    { timestamps: true }
);

// Prevent the same user from saving a recipe twice
favouriteSchema.index(
    { user: 1, recipeId: 1 },
    { unique: true }
);

const Favourite = mongoose.model("Favourite", favouriteSchema);

export default Favourite;