
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Users,
  ChefHat,
  Leaf,
  Utensils,
  Flame,
  LoaderCircle,
} from "lucide-react";
import API from "../services/api";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/recipes/${id}`);
        setRecipe(response.data.recipe || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load this recipe. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const ingredients = recipe?.extendedIngredients || [];

  const instructions =
    recipe?.analyzedInstructions?.flatMap((section) =>
      (section.steps || []).map((step) => step.step)
    ) || [];

  const fallbackInstructions = recipe?.instructions
    ? recipe.instructions
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .split(/\s*(?:\d+\.\s+|\n+)\s*/)
        .map((step) => step.trim())
        .filter(Boolean)
    : [];

  const cookingSteps =
    instructions.length > 0 ? instructions : fallbackInstructions;

  const nutrients = recipe?.nutrition?.nutrients || [];

  const getNutrient = (name) => {
    const nutrient = nutrients.find(
      (item) => item.name?.toLowerCase() === name.toLowerCase()
    );

    return nutrient
      ? `${Math.round(nutrient.amount)} ${nutrient.unit}`
      : "Not available";
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fafbf7] text-[#49674d]">
        <LoaderCircle size={38} className="animate-spin" />
        <p className="font-semibold">Loading recipe details...</p>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafbf7] px-6 text-center">
        <ChefHat size={48} className="mb-4 text-[#789777]" />
        <h2 className="np-heading text-3xl font-bold text-[#344e3a]">
          Recipe unavailable
        </h2>
        <p className="mt-3 text-[#718075]">
          {error || "We couldn't find this recipe."}
        </p>
        <Link to="/recipes" className="np-button-primary mt-6">
          <ArrowLeft size={17} />
          Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafbf7]">
      {/* Header */}
      <header className="border-b border-[#e8ede5] bg-white">
        <div className="np-container flex h-20 items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49674d] text-white">
              <Leaf size={21} />
            </div>
            <span className="np-heading text-2xl font-bold text-[#344e3a]">
              NutriPlan
            </span>
          </Link>

          <Link
            to="/recipes"
            className="flex items-center gap-2 text-sm font-semibold text-[#607f60] hover:text-[#344e3a]"
          >
            <ArrowLeft size={17} />
            Back to Recipes
          </Link>
        </div>
      </header>

      <main className="np-container py-10">
        {/* Recipe hero */}
        <section className="overflow-hidden rounded-3xl border border-[#e8ede5] bg-white shadow-[0_12px_35px_rgba(48,76,52,0.06)]">
          <div className="grid md:grid-cols-2">
            <div className="min-h-64 bg-[#e5eee2] md:min-h-[420px]">
              {recipe.image ? (
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="h-full max-h-[520px] w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-64 items-center justify-center text-[#789777]">
                  <Utensils size={60} />
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center p-7 md:p-10">
              <p className="np-eyebrow mb-3">Recipe Details</p>

              <h1 className="np-heading text-3xl font-bold leading-tight text-[#26372c] md:text-4xl">
                {recipe.title}
              </h1>

              {recipe.summary && (
                <p className="mt-5 text-sm leading-7 text-[#718075]">
                  {recipe.summary
                    .replace(/<[^>]*>/g, " ")
                    .replace(/&nbsp;/g, " ")
                    .replace(/&amp;/g, "&")}
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-5 text-sm text-[#607f60]">
                {recipe.readyInMinutes && (
                  <span className="flex items-center gap-2">
                    <Clock size={18} />
                    {recipe.readyInMinutes} minutes
                  </span>
                )}

                {recipe.servings && (
                  <span className="flex items-center gap-2">
                    <Users size={18} />
                    {recipe.servings} servings
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {recipe.vegetarian && (
                  <span className="rounded-full bg-[#edf4e9] px-3 py-1.5 text-xs font-semibold text-[#49674d]">
                    Vegetarian
                  </span>
                )}
                {recipe.vegan && (
                  <span className="rounded-full bg-[#edf4e9] px-3 py-1.5 text-xs font-semibold text-[#49674d]">
                    Vegan
                  </span>
                )}
                {recipe.glutenFree && (
                  <span className="rounded-full bg-[#f4f1e8] px-3 py-1.5 text-xs font-semibold text-[#82734c]">
                    Gluten Free
                  </span>
                )}
                {recipe.dairyFree && (
                  <span className="rounded-full bg-[#edf2f5] px-3 py-1.5 text-xs font-semibold text-[#587286]">
                    Dairy Free
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Ingredients and nutrition */}
        <div className="mt-10 grid gap-7 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-3xl border border-[#e8ede5] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1e7] text-[#49674d]">
                <Utensils size={22} />
              </div>
              <div>
                <h2 className="np-heading text-2xl font-bold text-[#344e3a]">
                  Ingredients
                </h2>
                <p className="text-sm text-[#718075]">
                  {ingredients.length} ingredients
                </p>
              </div>
            </div>

            {ingredients.length > 0 ? (
              <ul className="space-y-3">
                {ingredients.map((ingredient) => (
                  <li
                    key={ingredient.id || ingredient.name}
                    className="flex items-start gap-3 border-b border-[#eef1eb] pb-3 text-sm text-[#526354] last:border-0"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#789777]" />
                    <span>
                      {ingredient.original ||
                        `${ingredient.amount || ""} ${ingredient.unit || ""} ${ingredient.name}`}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#718075]">
                Ingredient information is not available for this recipe.
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-[#e8ede5] bg-white p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1e7] text-[#49674d]">
                <Flame size={22} />
              </div>
              <div>
                <h2 className="np-heading text-2xl font-bold text-[#344e3a]">
                  Nutrition
                </h2>
                <p className="text-sm text-[#718075]">
                  Estimated values per serving
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                ["Calories", getNutrient("Calories")],
                ["Protein", getNutrient("Protein")],
                ["Carbohydrates", getNutrient("Carbohydrates")],
                ["Fat", getNutrient("Fat")],
                ["Fiber", getNutrient("Fiber")],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between border-b border-[#eef1eb] pb-3 last:border-0"
                >
                  <span className="text-sm font-medium text-[#718075]">
                    {label}
                  </span>
                  <span className="text-sm font-bold text-[#344e3a]">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-5 text-[#8b978d]">
              Nutrition information is estimated and may vary with ingredients
              and serving sizes.
            </p>
          </section>
        </div>

        {/* Cooking instructions */}
        <section className="mt-7 rounded-3xl border border-[#e8ede5] bg-white p-6 md:p-8">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf1e7] text-[#49674d]">
              <ChefHat size={23} />
            </div>
            <div>
              <h2 className="np-heading text-2xl font-bold text-[#344e3a]">
                Cooking Instructions
              </h2>
              <p className="text-sm text-[#718075]">
                Follow the steps to prepare this recipe.
              </p>
            </div>
          </div>

          {cookingSteps.length > 0 ? (
            <ol className="space-y-5">
              {cookingSteps.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eaf1e7] text-sm font-bold text-[#49674d]">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-7 text-[#526354]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm leading-6 text-[#718075]">
              Cooking instructions are not available for this recipe.
            </p>
          )}
        </section>

        <div className="mt-8 text-center">
          <Link to="/recipes" className="np-button-secondary">
            <ArrowLeft size={17} />
            Explore More Recipes
          </Link>
        </div>
      </main>

      <footer className="mt-10 border-t border-[#e8ede5] bg-white py-6 text-center text-sm text-[#718075]">
        NutriPlan — Discover. Plan. Enjoy.
      </footer>
    </div>
  );
}

export default RecipeDetails;
