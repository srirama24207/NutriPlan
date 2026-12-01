
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Leaf,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ArrowLeft,
    Sparkles
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login({ email, password });
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to log in. Please check your details and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#fafbf7] p-4 md:p-7">
            <div className="mx-auto grid min-h-[calc(100vh-56px)] max-w-[1250px] overflow-hidden rounded-[30px] border border-[#e8ede5] bg-white shadow-[0_20px_70px_rgba(48,76,52,0.08)] lg:grid-cols-2">

                {/* LEFT - LOGIN FORM */}
                <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-12">

                    <Link to="/" className="flex w-fit items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49674d] text-white">
                            <Leaf size={22} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-[#344e3a]">
                            NutriPlan
                        </span>
                    </Link>

                    <div className="my-auto mx-auto w-full max-w-[420px] py-14">

                        <Link
                            to="/"
                            className="mb-9 inline-flex items-center gap-2 text-sm font-medium text-[#718075] transition hover:text-[#49674d]"
                        >
                            <ArrowLeft size={16} />
                            Back to home
                        </Link>

                        <div className="mb-8">
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f0f5ed] text-[#607f60]">
                                <Sparkles size={23} />
                            </div>

                            <p className="np-eyebrow">Welcome back</p>

                            <h1 className="np-heading mt-3 text-4xl font-semibold text-[#263b2c] sm:text-5xl">
                                Login to your account
                            </h1>

                            <p className="mt-4 leading-7 text-[#718075]">
                                Your recipes, meal plans and favourites are
                                waiting for you.
                            </p>
                        </div>

                        {error && (
                            <div
                                role="alert"
                                className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                            >
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#344e3a]">
                                    Email address
                                </label>

                                <div className="flex items-center gap-3 rounded-xl border border-[#e2e9df] bg-[#fafbf7] px-4 transition focus-within:border-[#789777] focus-within:ring-4 focus-within:ring-[#789777]/10">
                                    <Mail size={19} className="shrink-0 text-[#91a092]" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        autoComplete="email"
                                        required
                                        className="w-full bg-transparent py-4 text-sm text-[#26372c] outline-none placeholder:text-[#a0aaa1]"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-semibold text-[#344e3a]">
                                        Password
                                    </label>
                                </div>

                                <div className="flex items-center gap-3 rounded-xl border border-[#e2e9df] bg-[#fafbf7] px-4 transition focus-within:border-[#789777] focus-within:ring-4 focus-within:ring-[#789777]/10">
                                    <Lock size={19} className="shrink-0 text-[#91a092]" />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="w-full bg-transparent py-4 text-sm text-[#26372c] outline-none placeholder:text-[#a0aaa1]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-[#91a092] transition hover:text-[#49674d]"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="np-button-primary w-full py-4 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Logging in..." : "Login to NutriPlan"}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-sm text-[#718075]">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="font-bold text-[#49674d] hover:underline"
                            >
                                Create an account
                            </Link>
                        </p>
                    </div>

                    <p className="text-center text-xs text-[#a0aaa1]">
                        © {new Date().getFullYear()} NutriPlan. All rights reserved.
                    </p>
                </div>

                {/* RIGHT - IMAGE PANEL */}
                <div className="relative hidden min-h-[700px] overflow-hidden lg:block">
                    <img
                        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85"
                        alt="Fresh colourful salad with vegetables"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d3525]/90 via-[#1d3525]/20 to-[#1d3525]/10" />

                    <div className="absolute left-10 right-10 top-10">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
                            <Leaf size={16} />
                            Your everyday food companion
                        </span>
                    </div>

                    <div className="absolute bottom-12 left-10 right-10">
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#d5e5ce]">
                            Discover · Plan · Enjoy
                        </p>

                        <h2 className="np-heading max-w-lg text-5xl font-semibold leading-tight text-white">
                            Make room for better food choices.
                        </h2>

                        <p className="mt-5 max-w-md text-base leading-8 text-white/80">
                            Bring your recipes, meal planning and food
                            organization together in one simple place.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;
