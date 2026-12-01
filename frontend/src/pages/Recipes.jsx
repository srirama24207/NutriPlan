
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Clock,
  Users,
  Leaf,
  ChefHat,
  ArrowLeft,
  Utensils,
  Heart,
} from "lucide-react";
import API from "../services/api";

function Recipes() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  // Favourite states
  const [favouriteIds, setFavouriteIds] = useState([]);
  const [favouriteMessage, setFavouriteMessage] = useState("");

  // Load existing favourites
  useEffect(() => {
    const fetchFavouriteIds = async () => {
      try {
        const response = await API.get("/favourites");
        const data = response.data;

        const saved = Array.isArray(data)
          ? data
          : data.favourites || data.recipes || [];

        setFavouriteIds(
          saved.map((item) => String(item.recipeId))
        );
      } catch (err) {
        console.error("Could not load favourites:", err);
      }
    };

    fetchFavouriteIds();
  }, []);

  // Search recipes
  const searchRecipes = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Please enter a recipe or ingredient to search.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setFavouriteMessage("");
      setSearched(true);

      const response = await API.get("/recipes/search", {
        params: {
          query: query.trim(),
          number: 10,
        },
      });

      setRecipes(response.data.recipes || []);
    } catch (err) {
      setRecipes([]);
      setError(
        err.response?.data?.message ||
        "Unable to fetch recipes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Add or remove favourite
  const toggleFavourite = async (recipe) => {
    const recipeId = String(recipe.id);
    const isSaved = favouriteIds.includes(recipeId);

    try {
      setFavouriteMessage("");

      if (isSaved) {
        await API.delete(`/favourites/${recipe.id}`);

        setFavouriteIds((current) =>
          current.filter((id) => id !== recipeId)
        );

        setFavouriteMessage("Recipe removed from favourites.");
      } else {
        await API.post("/favourites", {
          recipeId: recipe.id,
          title: recipe.title,
          image: recipe.image,
        });

        setFavouriteIds((current) => [...current, recipeId]);

        setFavouriteMessage("Recipe saved to favourites.");
      }
    } catch (err) {
      setFavouriteMessage(
        err.response?.data?.message ||
        "Unable to update favourites. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbf7]">

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e8ede5] bg-white/90 backdrop-blur-md">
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
            to="/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-[#607f60] transition hover:text-[#344e3a]"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="np-container py-12">

        {/* Page heading */}
        <div className="mb-9">
          <p className="np-eyebrow mb-3">
            Discover something delicious
          </p>

          <h1 className="np-heading text-4xl font-bold text-[#26372c] md:text-5xl">
            Explore Recipes
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-[#718075]">
            Find recipes for your everyday meals. Search by dish name,
            ingredient, or the food you're in the mood for.
          </p>
        </div>

        {/* Search panel */}
        <section className="mb-12 rounded-3xl bg-[#eaf1e7] p-6 md:p-9">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#49674d]">
              <ChefHat size={23} />
            </div>

            <div>
              <h2 className="font-bold text-[#344e3a]">
                What would you like to cook?
              </h2>

              <p className="text-sm text-[#718075]">
                Try a dish name or an ingredient.
              </p>
            </div>
          </div>

          <form
            onSubmit={searchRecipes}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-[#dce6d8] bg-white px-4 py-3 focus-within:border-[#789777]">
              <Search size={20} className="shrink-0 text-[#789777]" />

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipes... e.g. vegetable pasta"
                className="w-full bg-transparent text-sm text-[#26372c] outline-none placeholder:text-[#a0aaa0]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="np-button-primary min-w-36 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Search size={17} />
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#718075]">
            <span className="font-semibold">Try:</span>

            {["Chicken", "Pasta", "Paneer", "Salad", "Rice"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="rounded-full border border-[#d5e1d1] bg-white/70 px-3 py-1.5 transition hover:border-[#789777] hover:bg-white"
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Favourite message */}
        {favouriteMessage && (
          <div className="mb-5 rounded-xl border border-[#cfdfca] bg-[#f2f6f0] px-4 py-3 text-sm font-medium text-[#49674d]">
            {favouriteMessage}
          </div>
        )}

        {/* Results heading */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="np-eyebrow mb-2">
              Your recipe collection
            </p>

            <h2 className="np-heading text-3xl font-bold text-[#26372c]">
              {searched ? "Search Results" : "Start Exploring"}
            </h2>
          </div>

          {recipes.length > 0 && (
            <span className="rounded-full bg-[#e5eee2] px-4 py-2 text-sm font-semibold text-[#49674d]">
              {recipes.length} recipes found
            </span>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-3xl border border-[#e8ede5] bg-white"
              >
                <div className="h-52 bg-[#e8ede5]" />

                <div className="space-y-3 p-5">
                  <div className="h-4 w-3/4 rounded bg-[#e8ede5]" />
                  <div className="h-3 w-1/2 rounded bg-[#e8ede5]" />
                  <div className="h-9 rounded-xl bg-[#e8ede5]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recipe cards */}
        {!loading && recipes.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => {
              const isFavourite = favouriteIds.includes(
                String(recipe.id)
              );

              return (
                <article
                  key={recipe.id}
                  className="group overflow-hidden rounded-3xl border border-[#e8ede5] bg-white shadow-[0_12px_35px_rgba(48,76,52,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(48,76,52,0.11)]"
                >
                  {/* Recipe image */}
                  <div className="relative h-56 overflow-hidden bg-[#e5eee2]">
                    {recipe.image ? (
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#789777]">
                        <Utensils size={42} />
                      </div>
                    )}

                    {recipe.vegetarian && (
                      <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#49674d]">
                        <Leaf size={13} />
                        Vegetarian
                      </span>
                    )}

                    {/* Favourite heart */}
                    <button
                      type="button"
                      onClick={() => toggleFavourite(recipe)}
                      aria-label={
                        isFavourite
                          ? "Remove from favourites"
                          : "Save to favourites"
                      }
                      className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
                    >
                      <Heart
                        size={21}
                        className={
                          isFavourite
                            ? "fill-red-500 text-red-500"
                            : "text-[#607f60]"
                        }
                      />
                    </button>
                  </div>

                  {/* Recipe information */}
                  <div className="p-5">
                    <h3 className="mb-4 min-h-14 text-lg font-bold leading-7 text-[#344e3a]">
                      {recipe.title}
                    </h3>

                    <div className="mb-5 flex flex-wrap gap-4 text-sm text-[#718075]">
                      {recipe.readyInMinutes && (
                        <span className="flex items-center gap-1.5">
                          <Clock size={16} />
                          {recipe.readyInMinutes} mins
                        </span>
                      )}

                      {recipe.servings && (
                        <span className="flex items-center gap-1.5">
                          <Users size={16} />
                          {recipe.servings} servings
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {recipe.vegan && (
                        <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-semibold text-[#49674d]">
                          Vegan
                        </span>
                      )}

                      {recipe.glutenFree && (
                        <span className="rounded-full bg-[#f4f1e8] px-3 py-1 text-xs font-semibold text-[#82734c]">
                          Gluten Free
                        </span>
                      )}

                      {recipe.dairyFree && (
                        <span className="rounded-full bg-[#edf2f5] px-3 py-1 text-xs font-semibold text-[#587286]">
                          Dairy Free
                        </span>
                      )}
                    </div>

                    {/* Internal recipe details link */}
                    <Link
                      to={`/recipes/${recipe.id}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#dce6d8] py-3 text-sm font-bold text-[#49674d] transition hover:border-[#49674d] hover:bg-[#f2f6f0]"
                    >
                      View Recipe
                      <ArrowLeft size={15} className="rotate-180" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* No results */}
        {!loading && searched && recipes.length === 0 && !error && (
          <div className="rounded-3xl border border-dashed border-[#cfdfca] bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f2f6f0] text-[#789777]">
              <Search size={29} />
            </div>

            <h3 className="np-heading text-2xl font-bold text-[#344e3a]">
              No recipes found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718075]">
              Try another dish name or ingredient. A different search may
              give you more results.
            </p>
          </div>
        )}

        {/* Initial state */}
        {!loading && !searched && (
          <div className="rounded-3xl border border-dashed border-[#cfdfca] bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f2f6f0] text-[#789777]">
              <Utensils size={29} />
            </div>

            <h3 className="np-heading text-2xl font-bold text-[#344e3a]">
              Your next meal starts here
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718075]">
              Search for your favourite dish or ingredient to discover
              recipes.
            </p>
          </div>
        )}
      </main>

      <footer className="border-t border-[#e8ede5] bg-white py-6">
        <div className="np-container flex flex-col items-center justify-between gap-2 text-sm text-[#718075] sm:flex-row">
          <span className="font-bold text-[#49674d]">NutriPlan</span>
          <span>Discover. Plan. Enjoy.</span>
        </div>
      </footer>
    </div>
  );
}

export default Recipes;
