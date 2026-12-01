
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Search, Flame, Beef, Wheat, Droplets,
  Apple, LoaderCircle, ChartNoAxesColumn, Salad
} from "lucide-react";
import API from "../services/api";

function Nutrition() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [nutrition, setNutrition] = useState(null);
  const [searching, setSearching] = useState(false);
  const [loadingNutrition, setLoadingNutrition] = useState(false);
  const [error, setError] = useState("");

  const searchRecipes = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Enter a recipe name to search.");
      return;
    }

    try {
      setSearching(true);
      setError("");
      setSelected(null);
      setNutrition(null);

      const response = await API.get("/recipes/search", {
        params: { query: query.trim(), number: 10 },
      });

      setRecipes(response.data.recipes || []);
    } catch (err) {
      setRecipes([]);
      setError(err.response?.data?.message || "Unable to search recipes.");
    } finally {
      setSearching(false);
    }
  };

  const fetchNutrition = async (recipe) => {
    try {
      setLoadingNutrition(true);
      setError("");
      setSelected(recipe);
      setNutrition(null);

      const response = await API.get(`/nutrition/${recipe.id}`);
      setNutrition(response.data.nutritionPerServing || {});
      setSelected(response.data.recipe || recipe);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load nutrition information.");
    } finally {
      setLoadingNutrition(false);
    }
  };

  const nutrients = [
    {
      key: "calories",
      label: "Calories",
      icon: Flame,
      color: "bg-[#fff2e6] text-[#c47b35]",
    },
    {
      key: "protein",
      label: "Protein",
      icon: Beef,
      color: "bg-[#f4eefa] text-[#8661a5]",
    },
    {
      key: "carbohydrates",
      label: "Carbohydrates",
      icon: Wheat,
      color: "bg-[#f8f2df] text-[#9a8140]",
    },
    {
      key: "fat",
      label: "Fat",
      icon: Droplets,
      color: "bg-[#eaf2f8] text-[#5c84a5]",
    },
    {
      key: "sugar",
      label: "Sugar",
      icon: Apple,
      color: "bg-[#fbecec] text-[#bd6868]",
    },
    {
      key: "fiber",
      label: "Fiber",
      icon: Salad,
      color: "bg-[#edf4e9] text-[#49674d]",
    },
  ];

  const displayValue = (value) => {
    if (!value || value.amount === undefined || value.amount === null) {
      return "Not available";
    }

    return `${Number(value.amount).toFixed(1)} ${value.unit || ""}`.trim();
  };

  return (
    <div className="min-h-screen bg-[#fafbf7]">
      <header className="border-b border-[#e8ede5] bg-white">
        <div className="np-container flex h-20 items-center justify-between">
          <Link to="/dashboard" className="np-heading text-2xl font-bold text-[#344e3a]">NutriPlan</Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-[#607f60]">
            <ArrowLeft size={17} /> Dashboard
          </Link>
        </div>
      </header>

      <main className="np-container py-12">
        <p className="np-eyebrow mb-3">Understand what you eat</p>
        <h1 className="np-heading text-4xl font-bold text-[#26372c]">Nutrition Analysis</h1>
        <p className="mt-3 max-w-2xl text-[#718075]">
          Search for a recipe to explore its estimated nutrition information per serving.
        </p>

        <section className="mt-8 rounded-3xl bg-[#eaf1e7] p-6 md:p-8">
          <form onSubmit={searchRecipes} className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#dce6d8] bg-white px-4 py-3">
              <Search size={19} className="text-[#789777]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a recipe..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button disabled={searching} className="np-button-primary disabled:opacity-60">
              <Search size={17} /> {searching ? "Searching..." : "Search Recipes"}
            </button>
          </form>
        </section>

        {error && (
          <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
        )}

        {searching && (
          <div className="flex justify-center py-12 text-[#49674d]">
            <LoaderCircle className="animate-spin" />
          </div>
        )}

        {!searching && recipes.length > 0 && (
          <section className="mt-10">
            <h2 className="np-heading mb-5 text-2xl font-bold text-[#344e3a]">Select a recipe</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recipes.map((recipe) => (
                <button
                  key={recipe.id}
                  onClick={() => fetchNutrition(recipe)}
                  className={`overflow-hidden rounded-2xl border bg-white text-left transition hover:-translate-y-1 hover:shadow-lg ${
                    selected?.id === recipe.id
                      ? "border-[#789777] ring-2 ring-[#cfdfca]"
                      : "border-[#e8ede5]"
                  }`}
                >
                  {recipe.image && (
                    <img src={recipe.image} alt={recipe.title} className="h-36 w-full object-cover" />
                  )}
                  <div className="p-4">
                    <p className="font-bold text-[#344e3a]">{recipe.title}</p>
                    <p className="mt-2 text-xs font-semibold text-[#607f60]">View nutrition information →</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {loadingNutrition && (
          <div className="mt-10 flex flex-col items-center gap-3 py-12 text-[#49674d]">
            <LoaderCircle size={32} className="animate-spin" />
            <p className="text-sm font-semibold">Analysing nutrition information...</p>
          </div>
        )}

        {nutrition && selected && !loadingNutrition && (
          <section className="mt-10">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              {selected.image && (
                <img src={selected.image} alt={selected.title} className="h-20 w-20 rounded-2xl object-cover" />
              )}
              <div>
                <p className="np-eyebrow mb-1">Selected recipe</p>
                <h2 className="np-heading text-2xl font-bold text-[#344e3a]">{selected.title}</h2>
                <p className="mt-1 text-sm text-[#718075]">
                  Estimated values per serving
                  {selected.servings ? ` · ${selected.servings} servings in recipe` : ""}
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {nutrients.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.key} className="np-card p-6">
                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}>
                      <Icon size={23} />
                    </div>
                    <p className="text-sm font-medium text-[#718075]">{item.label}</p>
                    <p className="mt-2 text-2xl font-bold text-[#344e3a]">
                      {displayValue(nutrition[item.key])}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-[#cfdfca] bg-[#f2f6f0] p-5">
              <div className="flex items-center gap-2 font-bold text-[#49674d]">
                <ChartNoAxesColumn size={19} /> Nutrition information
              </div>
              <p className="mt-2 text-sm leading-6 text-[#718075]">
                These values are estimates and can vary depending on ingredient brands, preparation methods and serving sizes. They are general information, not medical advice.
              </p>
            </div>
          </section>
        )}

        {!searching && !loadingNutrition && recipes.length === 0 && !nutrition && (
          <div className="mt-10 rounded-3xl border border-dashed border-[#cfdfca] bg-white px-6 py-14 text-center">
            <Flame size={36} className="mx-auto mb-3 text-[#789777]" />
            <h2 className="np-heading text-2xl font-bold text-[#344e3a]">Explore recipe nutrition</h2>
            <p className="mt-2 text-sm text-[#718075]">Search for a recipe to see its nutrition details.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Nutrition;
