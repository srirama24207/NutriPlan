
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Clock,
  Users,
  Trash2,
  LoaderCircle,
  ChefHat,
} from "lucide-react";
import API from "../services/api";

function Favourites() {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFavourites = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/favourites");
      const data = response.data;

      setFavourites(
        Array.isArray(data)
          ? data
          : data.favourites || data.recipes || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load your favourite recipes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, []);

  const removeFavourite = async (recipeId) => {
    try {
      await API.delete(`/favourites/${recipeId}`);

      setFavourites((current) =>
        current.filter(
          (item) => String(item.recipeId) !== String(recipeId)
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to remove this favourite."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbf7]">
      <header className="border-b border-[#e8ede5] bg-white">
        <div className="np-container flex h-20 items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49674d] text-white">
              <Heart size={21} />
            </div>
            <span className="np-heading text-2xl font-bold text-[#344e3a]">
              NutriPlan
            </span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-sm font-semibold text-[#607f60] hover:text-[#344e3a]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="np-container py-12">
        <div className="mb-9">
          <p className="np-eyebrow mb-3">Your personal collection</p>
          <h1 className="np-heading text-4xl font-bold text-[#26372c] md:text-5xl">
            Favourite Recipes
          </h1>
          <p className="mt-3 text-[#718075]">
            All the recipes you've saved in one place.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-[#49674d]">
            <LoaderCircle size={36} className="animate-spin" />
            <p className="text-sm font-semibold">Loading favourites...</p>
          </div>
        ) : favourites.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="np-heading text-2xl font-bold text-[#344e3a]">
                Saved Recipes
              </h2>
              <span className="rounded-full bg-[#e5eee2] px-4 py-2 text-sm font-semibold text-[#49674d]">
                {favourites.length} saved
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favourites.map((item) => (
                <article
                  key={item._id || item.recipeId}
                  className="group overflow-hidden rounded-3xl border border-[#e8ede5] bg-white shadow-[0_12px_35px_rgba(48,76,52,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(48,76,52,0.11)]"
                >
                  <div className="relative h-52 bg-[#e5eee2]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#789777]">
                        <ChefHat size={42} />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => removeFavourite(item.recipeId)}
                      aria-label="Remove from favourites"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="p-5">
                    <h3 className="mb-5 min-h-14 text-lg font-bold leading-7 text-[#344e3a]">
                      {item.title}
                    </h3>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <Link
                        to={`/recipes/${item.recipeId}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#49674d] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#344e3a]"
                      >
                        View Recipe
                      </Link>

                      <button
                        type="button"
                        onClick={() => removeFavourite(item.recipeId)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-[#e8ede5] px-4 py-3 text-sm font-semibold text-[#718075] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#cfdfca] bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f2f6f0] text-[#789777]">
              <Heart size={30} />
            </div>

            <h2 className="np-heading text-2xl font-bold text-[#344e3a]">
              No favourites yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#718075]">
              Explore recipes and save the ones you'd like to try later.
            </p>

            <Link to="/recipes" className="np-button-primary mt-6">
              Explore Recipes
            </Link>
          </div>
        )}
      </main>

      <footer className="border-t border-[#e8ede5] bg-white py-6 text-center text-sm text-[#718075]">
        NutriPlan — Discover. Plan. Enjoy.
      </footer>
    </div>
  );
}

export default Favourites;
