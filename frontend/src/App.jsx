

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Recipes from "./pages/Recipes.jsx";
import RecipeDetails from "./pages/RecipeDetails";
import Favourites from "./pages/Favourites";
import MealPlanner from "./pages/MealPlanner";
import ShoppingList from "./pages/ShoppingList";
import AIChat from "./pages/AIChat";
import Nutrition from "./pages/Nutrition";

import { useAuth } from "./context/AuthContext";

function ProtectedRoute({ children }) {
    const { user } = useAuth();

    return user ? children : <Navigate to="/login" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Pages */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Pages */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/recipes"
                    element={
                        <ProtectedRoute>
                            <Recipes />
                        </ProtectedRoute>
                    }
                />

                <Route
                     path="/recipes/:id"
                    element={
                        <ProtectedRoute>
                        <RecipeDetails />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/favourites"
                    element={
                        <ProtectedRoute>
                            <Favourites />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/meal-planner"
                    element={
                    <ProtectedRoute>
                    <MealPlanner />
                    </ProtectedRoute>
                        }
                />

                <Route
                    path="/shopping-list"
                    element={
                    <ProtectedRoute>
                    <ShoppingList />
                    </ProtectedRoute>
                        }
                />

                <Route
                    path="/ai-assistant"
                    element={
                    <ProtectedRoute>
                    <AIChat />
                    </ProtectedRoute>
                        }
                />

                <Route
                    path="/nutrition"
                    element={
                    <ProtectedRoute>
                    <Nutrition />
                    </ProtectedRoute>
                        }
                />

                {/* Redirect any unknown routes to home */}
                <Route path="*" element={<Navigate to="/" replace />} />

                {/* Redirect any unknown routes to home */}

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
