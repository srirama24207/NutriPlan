
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ShoppingBasket, Plus, Trash2, CheckCircle2,
  Circle, LoaderCircle, Sparkles
} from "lucide-react";
import API from "../services/api";

function ShoppingList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    ingredientName: "",
    quantity: "",
    unit: "",
  });

  const [recipeForm, setRecipeForm] = useState({
    recipeId: "",
    servings: 1,
  });

  const [saving, setSaving] = useState(false);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await API.get("/shopping-list");
      setItems(response.data.items || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load shopping list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await API.post("/shopping-list", {
        ingredientName: form.ingredientName.trim(),
        quantity: form.quantity,
        unit: form.unit,
      });

      setForm({ ingredientName: "", quantity: "", unit: "" });
      setMessage("Ingredient added to your shopping list.");
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add ingredient.");
    } finally {
      setSaving(false);
    }
  };

  const generateFromRecipe = async (e) => {
    e.preventDefault();

    if (!recipeForm.recipeId) {
      setError("Enter a recipe ID.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await API.post("/shopping-list/from-recipe", {
        recipeId: Number(recipeForm.recipeId),
        servings: Number(recipeForm.servings),
      });

      setMessage("Ingredients from the recipe were added.");
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to generate shopping list.");
    } finally {
      setSaving(false);
    }
  };

  const togglePurchased = async (item) => {
    try {
      await API.put(`/shopping-list/${item._id}`, {
        purchased: !item.purchased,
      });

      setItems((current) =>
        current.map((entry) =>
          entry._id === item._id
            ? { ...entry, purchased: !entry.purchased }
            : entry
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update item.");
    }
  };

  const deleteItem = async (id) => {
    try {
      await API.delete(`/shopping-list/${id}`);
      setItems((current) => current.filter((item) => item._id !== id));
      setMessage("Item removed from your list.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete item.");
    }
  };

  const purchasedCount = items.filter((item) => item.purchased).length;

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
        <p className="np-eyebrow mb-3">Keep everything organised</p>
        <h1 className="np-heading text-4xl font-bold text-[#26372c]">Shopping List</h1>
        <p className="mt-3 text-[#718075]">Manage ingredients you need for your planned meals.</p>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="np-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Plus className="text-[#49674d]" />
              <h2 className="np-heading text-xl font-bold text-[#344e3a]">Add an ingredient</h2>
            </div>

            <form onSubmit={addItem} className="space-y-3">
              <input
                required
                placeholder="Ingredient name"
                value={form.ingredientName}
                onChange={(e) => setForm({ ...form, ingredientName: e.target.value })}
                className="w-full rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  placeholder="Quantity"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="min-w-0 rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
                />
                <input
                  placeholder="Unit (kg, g, cups...)"
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value })}
                  className="min-w-0 rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
                />
              </div>
              <button disabled={saving} className="np-button-primary w-full disabled:opacity-60">
                <Plus size={17} /> Add Ingredient
              </button>
            </form>
          </div>

          <div className="np-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Sparkles className="text-[#49674d]" />
              <h2 className="np-heading text-xl font-bold text-[#344e3a]">Generate from recipe</h2>
            </div>

            <p className="mb-4 text-sm leading-6 text-[#718075]">
              Automatically add the ingredients of a recipe to your shopping list.
            </p>

            <form onSubmit={generateFromRecipe} className="space-y-3">
              <input
                required
                type="number"
                min="1"
                placeholder="Recipe ID"
                value={recipeForm.recipeId}
                onChange={(e) => setRecipeForm({ ...recipeForm, recipeId: e.target.value })}
                className="w-full rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
              />
              <input
                required
                type="number"
                min="1"
                placeholder="Number of servings"
                value={recipeForm.servings}
                onChange={(e) => setRecipeForm({ ...recipeForm, servings: e.target.value })}
                className="w-full rounded-xl border border-[#dce6d8] px-4 py-3 text-sm"
              />
              <button disabled={saving} className="np-button-primary w-full disabled:opacity-60">
                <Sparkles size={17} /> Generate Shopping List
              </button>
            </form>
          </div>
        </section>

        {error && <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-5 rounded-xl bg-[#f2f6f0] p-4 text-sm text-[#49674d]">{message}</p>}

        <section className="np-card mt-8 p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ShoppingBasket className="text-[#49674d]" size={25} />
              <h2 className="np-heading text-2xl font-bold text-[#344e3a]">Your items</h2>
            </div>
            <span className="rounded-full bg-[#e5eee2] px-4 py-2 text-sm font-semibold text-[#49674d]">
              {purchasedCount} / {items.length} completed
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center py-10 text-[#49674d]">
              <LoaderCircle className="animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingBasket size={38} className="mx-auto mb-3 text-[#789777]" />
              <h3 className="np-heading text-xl font-bold text-[#344e3a]">Your list is empty</h3>
              <p className="mt-2 text-sm text-[#718075]">Add ingredients or generate a list from a recipe.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item._id} className="flex items-center gap-3 rounded-2xl border border-[#e8ede5] p-4">
                  <button
                    type="button"
                    onClick={() => togglePurchased(item)}
                    aria-label={item.purchased ? "Mark as not purchased" : "Mark as purchased"}
                    className="shrink-0 text-[#607f60]"
                  >
                    {item.purchased
                      ? <CheckCircle2 size={23} className="text-[#49674d]" />
                      : <Circle size={23} />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className={`font-semibold ${item.purchased ? "text-[#9aa49b] line-through" : "text-[#344e3a]"}`}>
                      {item.ingredientName}
                    </p>
                    <p className="mt-1 text-xs text-[#718075]">
                      {[item.quantity, item.unit].filter(Boolean).join(" ")}
                      {item.recipeTitle ? ` · For ${item.recipeTitle}` : ""}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteItem(item._id)}
                    aria-label="Delete ingredient"
                    className="shrink-0 rounded-lg p-2 text-red-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default ShoppingList;
