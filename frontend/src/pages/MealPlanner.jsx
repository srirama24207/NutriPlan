
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, CalendarDays, Plus, Trash2, Clock, Users,
  LoaderCircle, ChefHat
} from "lucide-react";
import API from "../services/api";

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const mealTypes = ["breakfast", "lunch", "dinner", "snack"];

function MealPlanner() {
  const [date, setDate] = useState(today());
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState({
    mealType: "breakfast",
    recipeId: "",
    title: "",
    image: "",
    servings: 1,
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchMeals = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await API.get(`/meal-plans/date/${date}`);
      setMeals(response.data.mealPlans || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load meal plan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, [date]);

  const addMeal = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.recipeId.trim()) {
      setError("Enter both a recipe name and recipe ID.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await API.post("/meal-plans", {
        ...form,
        date,
        recipeId: Number(form.recipeId),
        servings: Number(form.servings),
      });

      setForm({
        mealType: "breakfast",
        recipeId: "",
        title: "",
        image: "",
        servings: 1,
      });

      setMessage("Meal added to your plan.");
      await fetchMeals();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add meal.");
    } finally {
      setSaving(false);
    }
  };

  const updateServings = async (meal, servings) => {
    const value = Number(servings);
    if (!value || value < 1) return;

    try {
      await API.put(`/meal-plans/${meal._id}`, { servings: value });
      await fetchMeals();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update servings.");
    }
  };

  const deleteMeal = async (id) => {
    try {
      await API.delete(`/meal-plans/${id}`);
      setMeals((current) => current.filter((meal) => meal._id !== id));
      setMessage("Meal removed from your plan.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete meal.");
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbf7]">
      <header className="border-b border-[#e8ede5] bg-white">
        <div className="np-container flex h-20 items-center justify-between">
          <Link to="/dashboard" className="np-heading text-2xl font-bold text-[#344e3a]">
            NutriPlan
          </Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-[#607f60]">
            <ArrowLeft size={17} /> Dashboard
          </Link>
        </div>
      </header>

      <main className="np-container py-12">
        <p className="np-eyebrow mb-3">Organise your meals</p>
        <h1 className="np-heading text-4xl font-bold text-[#26372c]">Meal Planner</h1>
        <p className="mt-3 text-[#718075]">Plan breakfast, lunch, dinner and snacks for your day.</p>

        <section className="np-card mt-8 p-6 md:p-8">
          <div className="mb-5 flex items-center gap-3">
            <CalendarDays className="text-[#49674d]" />
            <h2 className="np-heading text-2xl font-bold text-[#344e3a]">Choose a date</h2>
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full max-w-xs rounded-xl border border-[#dce6d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#789777]"
          />
        </section>

        <section className="np-card mt-7 p-6 md:p-8">
          <h2 className="np-heading mb-6 text-2xl font-bold text-[#344e3a]">Add a meal</h2>
          <form onSubmit={addMeal} className="grid gap-4 sm:grid-cols-2">
            <select
              value={form.mealType}
              onChange={(e) => setForm({ ...form, mealType: e.target.value })}
              className="rounded-xl border border-[#dce6d8] bg-white px-4 py-3 text-sm"
            >
              {mealTypes.map((type) => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border border-[#dce6d8] bg-white px-4 py-3 text-sm"
            />

            <input
              required
              placeholder="Recipe name"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
            />

            <input
              required
              type="number"
              min="1"
              placeholder="Recipe ID"
              value={form.recipeId}
              onChange={(e) => setForm({ ...form, recipeId: e.target.value })}
              className="rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
            />

            <input
              type="number"
              min="1"
              value={form.servings}
              onChange={(e) => setForm({ ...form, servings: e.target.value })}
              placeholder="Servings"
              className="rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
            />

            <input
              placeholder="Recipe image URL (optional)"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
            />

            <button disabled={saving} className="np-button-primary sm:col-span-2 disabled:opacity-60">
              <Plus size={18} /> {saving ? "Adding..." : "Add to Meal Plan"}
            </button>
          </form>
          <p className="mt-3 text-xs text-[#8b978d]">
            You can find a recipe ID by opening its details page. We'll connect recipe selection directly to the planner in a later improvement.
          </p>
        </section>

        {error && <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-5 rounded-xl bg-[#f2f6f0] p-4 text-sm text-[#49674d]">{message}</p>}

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="np-heading text-2xl font-bold text-[#344e3a]">Your meals</h2>
            <span className="rounded-full bg-[#e5eee2] px-4 py-2 text-sm font-semibold text-[#49674d]">{meals.length} planned</span>
          </div>

          {loading ? (
            <div className="flex justify-center py-12 text-[#49674d]"><LoaderCircle className="animate-spin" /></div>
          ) : meals.length === 0 ? (
            <div className="np-card py-14 text-center">
              <ChefHat size={36} className="mx-auto mb-3 text-[#789777]" />
              <h3 className="np-heading text-xl font-bold text-[#344e3a]">No meals planned</h3>
              <p className="mt-2 text-sm text-[#718075]">Add your first meal for this date.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {meals.map((meal) => (
                <article key={meal._id} className="np-card overflow-hidden">
                  {meal.image && <img src={meal.image} alt={meal.title} className="h-40 w-full object-cover" />}
                  <div className="p-5">
                    <span className="rounded-full bg-[#eaf1e7] px-3 py-1 text-xs font-bold capitalize text-[#49674d]">{meal.mealType}</span>
                    <h3 className="mt-3 font-bold text-[#344e3a]">{meal.title}</h3>
                    <div className="mt-3 flex items-center gap-2 text-sm text-[#718075]">
                      <Users size={16} /> Servings
                      <input
                        type="number"
                        min="1"
                        defaultValue={meal.servings || 1}
                        onBlur={(e) => updateServings(meal, e.target.value)}
                        className="w-16 rounded-lg border border-[#dce6d8] px-2 py-1"
                      />
                    </div>
                    <button onClick={() => deleteMeal(meal._id)} className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-700">
                      <Trash2 size={16} /> Remove meal
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default MealPlanner;
