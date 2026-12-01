
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Leaf,
    LayoutDashboard,
    Search,
    Heart,
    CalendarDays,
    ShoppingBasket,
    Sparkles,
    ChartNoAxesCombined,
    LogOut,
    Menu,
    X,
    ArrowRight,
    UserRound,
    Settings,
    Bell,
    Utensils,
    Sprout
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const features = [
    {
        title: "Discover Recipes",
        description: "Explore delicious recipes and find something new to prepare.",
        icon: Search,
        link: "/recipes",
        label: "Explore recipes",
        color: "bg-[#eaf2e6] text-[#49674d]"
    },
    {
        title: "Favourite Recipes",
        description: "Keep your favourite dishes together for easy access.",
        icon: Heart,
        link: "/favourites",
        label: "View favourites",
        color: "bg-[#f8ece9] text-[#b87568]"
    },
    {
        title: "Meal Planner",
        description: "Organize breakfast, lunch, dinner and your daily meals.",
        icon: CalendarDays,
        link: "/meal-planner",
        label: "Plan meals",
        color: "bg-[#f0edf8] text-[#8371a7]"
    },
    {
        title: "Shopping List",
        description: "Manage ingredients and organize your shopping.",
        icon: ShoppingBasket,
        link: "/shopping-list",
        label: "Manage list",
        color: "bg-[#faf0df] text-[#b68b4d]"
    },
    {
        title: "AI Food Assistant",
        description: "Get helpful food suggestions and answers to nutrition questions.",
        icon: Sparkles,
        link: "/ai-assistant",
        label: "Ask AI assistant",
        color: "bg-[#e9eff8] text-[#6381a8]"
    },
    {
        title: "Nutrition Information",
        description: "Explore the nutritional information of your recipes.",
        icon: ChartNoAxesCombined,
        link: "/nutrition",
        label: "View nutrition",
        color: "bg-[#e8f3ef] text-[#568b77]"
    }
];

const navigation = [
    { name: "Overview", icon: LayoutDashboard, link: "/dashboard" },
    { name: "Discover Recipes", icon: Search, link: "/recipes" },
    { name: "Favourites", icon: Heart, link: "/favourites" },
    { name: "Meal Planner", icon: CalendarDays, link: "/meal-planner" },
    { name: "Shopping List", icon: ShoppingBasket, link: "/shopping-list" },
    { name: "AI Assistant", icon: Sparkles, link: "/ai-assistant" },
    { name: "Nutrition", icon: ChartNoAxesCombined, link: "/nutrition" }
];

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const firstName = user?.name?.trim()?.split(" ")[0] || "there";

    return (
        <div className="min-h-screen bg-[#f7f9f5]">

            {/* MOBILE SIDEBAR BACKDROP */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-[#e8ede5] bg-white transition-transform duration-300 lg:translate-x-0 ${
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* BRAND */}
                <div className="flex h-[85px] items-center justify-between border-b border-[#edf0ea] px-6">
                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49674d] text-white">
                            <Leaf size={22} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-[#344e3a]">
                            NutriPlan
                        </span>
                    </Link>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-lg p-2 text-[#718075] hover:bg-[#f2f6f0] lg:hidden"
                        aria-label="Close navigation"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* NAVIGATION */}
                <div className="flex-1 overflow-y-auto px-4 py-7">
                    <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#a0aaa1]">
                        Workspace
                    </p>

                    <nav className="space-y-1.5">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            const active = item.link === "/dashboard";

                            return (
                                <Link
                                    key={item.name}
                                    to={item.link}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                        active
                                            ? "bg-[#eaf2e6] text-[#49674d]"
                                            : "text-[#718075] hover:bg-[#f5f7f2] hover:text-[#49674d]"
                                    }`}
                                >
                                    <Icon size={19} />
                                    {item.name}
                                    {active && (
                                        <span className="ml-auto h-2 w-2 rounded-full bg-[#789777]" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="mt-10 rounded-2xl bg-[#f0f5ed] p-5">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#607f60]">
                            <Sprout size={22} />
                        </div>

                        <h3 className="font-bold text-[#344e3a]">
                            Plan with ease
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-[#718075]">
                            Keep your recipes, meals and shopping organized in one place.
                        </p>
                    </div>
                </div>

                {/* USER PROFILE AND LOGOUT */}
                <div className="border-t border-[#edf0ea] p-4">
                    <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#f7f9f5] p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dce8d7] text-[#49674d]">
                            <UserRound size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-[#344e3a]">
                                {user?.name || "NutriPlan User"}
                            </p>
                            <p className="truncate text-xs text-[#879187]">
                                {user?.email || "Welcome"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#a26c63] transition hover:bg-[#fbf0ed]"
                    >
                        <LogOut size={19} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="min-h-screen lg:ml-[270px]">

                {/* TOP BAR */}
                <header className="sticky top-0 z-30 flex h-[85px] items-center justify-between border-b border-[#e8ede5] bg-white/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-xl border border-[#e8ede5] p-2.5 text-[#49674d] hover:bg-[#f0f5ed] lg:hidden"
                            aria-label="Open navigation"
                        >
                            <Menu size={21} />
                        </button>

                        <div>
                            <p className="text-xs font-medium text-[#879187]">
                                Workspace
                            </p>
                            <h2 className="text-lg font-bold text-[#344e3a]">
                                Dashboard
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden text-right sm:block">
                            <p className="text-sm font-bold text-[#344e3a]">
                                {user?.name || "NutriPlan User"}
                            </p>
                            <p className="text-xs text-[#879187]">
                                Welcome back
                            </p>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf2e6] text-[#49674d]">
                            <UserRound size={20} />
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

                    {/* WELCOME BANNER */}
                    <section className="relative mb-9 overflow-hidden rounded-[26px] bg-[#344e3a] px-7 py-9 sm:px-10 sm:py-11">
                        <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
                        <div className="absolute -bottom-36 right-48 h-72 w-72 rounded-full border-[35px] border-white/5" />

                        <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                            <div className="max-w-xl">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#d5e5ce]">
                                    <Leaf size={14} />
                                    YOUR PERSONAL FOOD COMPANION
                                </div>

                                <h1 className="np-heading text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
                                    Welcome back, {firstName}!
                                </h1>

                                <p className="mt-4 max-w-lg text-sm leading-7 text-[#d2ded0] sm:text-base">
                                    Ready to discover new recipes, plan your meals
                                    and organize your food routine? Everything
                                    starts here.
                                </p>

                                <Link
                                    to="/recipes"
                                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#344e3a] transition hover:-translate-y-1 hover:bg-[#edf3e9]"
                                >
                                    Explore Recipes
                                    <ArrowRight size={17} />
                                </Link>
                            </div>

                            <div className="hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#d5e5ce] md:flex">
                                <Utensils size={65} strokeWidth={1.2} />
                            </div>
                        </div>
                    </section>

                    {/* SECTION HEADING */}
                    <section className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="np-eyebrow">Your workspace</p>
                            <h2 className="np-heading mt-2 text-3xl font-semibold text-[#263b2c]">
                                What would you like to do?
                            </h2>
                            <p className="mt-2 text-sm text-[#879187]">
                                Choose a feature to get started.
                            </p>
                        </div>
                    </section>

                    {/* FEATURE CARDS */}
                    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <Link
                                    to={feature.link}
                                    key={feature.title}
                                    className="group rounded-[21px] border border-[#e8ede5] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#cfdfca] hover:shadow-[0_15px_35px_rgba(48,76,52,0.08)]"
                                >
                                    <div className="mb-6 flex items-center justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.color}`}>
                                            <Icon size={23} />
                                        </div>

                                        <ArrowRight
                                            size={19}
                                            className="text-[#b1bbb1] transition group-hover:translate-x-1 group-hover:text-[#49674d]"
                                        />
                                    </div>

                                    <h3 className="text-lg font-bold text-[#344e3a]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#879187]">
                                        {feature.description}
                                    </p>

                                    <div className="mt-6 border-t border-[#edf0ea] pt-4 text-sm font-bold text-[#607f60]">
                                        {feature.label}
                                    </div>
                                </Link>
                            );
                        })}
                    </section>

                    {/* BOTTOM INFORMATION PANEL */}
                    <section className="mt-9 grid gap-5 md:grid-cols-2">
                        <div className="flex items-start gap-4 rounded-[20px] border border-[#e8ede5] bg-white p-6">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f5ed] text-[#607f60]">
                                <Sprout size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-[#344e3a]">
                                    Your food journey, simplified
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#879187]">
                                    Explore recipes and organize your meals
                                    with tools designed to make everyday
                                    food planning easier.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 rounded-[20px] border border-[#e8ede5] bg-white p-6">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0edf8] text-[#8371a7]">
                                <Sparkles size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-[#344e3a]">
                                    Meet your AI food assistant
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-[#879187]">
                                    Ask food-related questions and explore
                                    helpful suggestions with your AI assistant.
                                </p>
                                <Link
                                    to="/ai-assistant"
                                    className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#607f60] hover:underline"
                                >
                                    Try AI Assistant <ArrowRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* FOOTER */}
                    <footer className="mt-12 border-t border-[#e8ede5] py-6 text-center">
                        <p className="text-xs text-[#a0aaa1]">
                            © {new Date().getFullYear()} NutriPlan. Discover. Plan. Enjoy.
                        </p>
                    </footer>

                </div>
            </main>
        </div>
    );
}

export default Dashboard;
