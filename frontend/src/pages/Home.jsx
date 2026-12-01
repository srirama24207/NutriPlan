
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Leaf,
    Menu,
    X,
    ArrowRight,
    Search,
    CalendarDays,
    ShoppingBasket,
    Sparkles,
    ChartNoAxesCombined,
    Heart,
    Check,
    Utensils,
    Sprout,
    Clock3
} from "lucide-react";

const features = [
    {
        icon: Search,
        title: "Discover Recipes",
        description:
            "Explore recipes and discover new dishes based on ingredients and preferences."
    },
    {
        icon: CalendarDays,
        title: "Meal Planning",
        description:
            "Organize your meals and make everyday food planning simpler."
    },
    {
        icon: ShoppingBasket,
        title: "Smart Shopping List",
        description:
            "Keep your ingredients organized and create shopping lists from recipes."
    },
    {
        icon: Sparkles,
        title: "AI Food Assistant",
        description:
            "Get helpful food suggestions and answers to everyday nutrition questions."
    },
    {
        icon: ChartNoAxesCombined,
        title: "Nutrition Information",
        description:
            "Explore nutritional information to better understand your meals."
    },
    {
        icon: Heart,
        title: "Your Favourites",
        description:
            "Save recipes you enjoy and find them easily whenever you need them."
    }
];

function Home() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="min-h-screen overflow-hidden bg-[#fafbf7]">

            {/* NAVBAR */}
            <header className="relative z-20 border-b border-[#e8ede5] bg-[#fafbf7]/95">
                <nav className="np-container flex h-[82px] items-center justify-between">

                    <Link to="/" className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#49674d] text-white">
                            <Leaf size={22} />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-[#344e3a]">
                            NutriPlan
                        </span>
                    </Link>

                    <div className="hidden items-center gap-9 text-sm font-medium text-[#647267] md:flex">
                        <a href="#home" className="transition hover:text-[#49674d]">
                            Home
                        </a>
                        <a href="#features" className="transition hover:text-[#49674d]">
                            Features
                        </a>
                        <a href="#about" className="transition hover:text-[#49674d]">
                            About
                        </a>
                    </div>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            to="/login"
                            className="rounded-full px-5 py-3 text-sm font-semibold text-[#49674d] transition hover:bg-[#f0f4ed]"
                        >
                            Log in
                        </Link>
                        <Link to="/register" className="np-button-primary text-sm">
                            Get Started <ArrowRight size={17} />
                        </Link>
                    </div>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-[#344e3a] md:hidden"
                        aria-label="Toggle navigation menu"
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>
                </nav>

                {menuOpen && (
                    <div className="absolute left-0 right-0 top-full border-b border-[#e8ede5] bg-white p-5 shadow-lg md:hidden">
                        <div className="flex flex-col gap-4">
                            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
                            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                            <Link to="/login" className="font-semibold text-[#49674d]">Log in</Link>
                            <Link to="/register" className="np-button-primary">Get Started</Link>
                        </div>
                    </div>
                )}
            </header>

            {/* HERO SECTION */}
            <main>
                <section id="home" className="relative py-16 md:py-24">
                    <div className="np-container grid items-center gap-14 lg:grid-cols-2">

                        <div className="relative z-10">
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce8d7] bg-[#f0f5ed] px-4 py-2 text-sm font-semibold text-[#49674d]">
                                <Sprout size={17} />
                                A smarter way to plan your meals
                            </div>

                            <h1 className="np-heading max-w-[650px] text-5xl font-semibold leading-[1.12] text-[#263b2c] md:text-6xl lg:text-[68px]">
                                Eat better.
                                <br />
                                Plan smarter.
                                <br />
                                <span className="text-[#789777]">Live balanced.</span>
                            </h1>

                            <p className="mt-7 max-w-[510px] text-base leading-8 text-[#718075] md:text-lg">
                                Discover delicious recipes, organize your meals,
                                manage your shopping lists and explore nutrition
                                with your personal food planning companion.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-4">
                                <Link to="/register" className="np-button-primary">
                                    Start Planning <ArrowRight size={18} />
                                </Link>

                                <a href="#features" className="np-button-secondary">
                                    Explore Features
                                </a>
                            </div>

                            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#718075]">
                                <span className="flex items-center gap-2">
                                    <Check size={17} className="text-[#789777]" />
                                    Easy meal planning
                                </span>
                                <span className="flex items-center gap-2">
                                    <Check size={17} className="text-[#789777]" />
                                    Personalized preferences
                                </span>
                            </div>
                        </div>

                        {/* HERO IMAGE */}
                        <div className="relative mx-auto w-full max-w-[550px]">
                            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#e5eee2] blur-2xl" />
                            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#e9e8d7] blur-2xl" />

                            <div className="relative overflow-hidden rounded-[32px] border-[8px] border-white shadow-[0_25px_70px_rgba(48,76,52,0.15)]">
                                <img
                                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1100&q=85"
                                    alt="A colourful selection of fresh and balanced food"
                                    className="h-[400px] w-full object-cover md:h-[510px]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#17291d]/35 via-transparent to-transparent" />
                            </div>

                            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-[#e8ede5] bg-white p-4 shadow-xl md:-left-10">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2e6] text-[#49674d]">
                                    <Utensils size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#344e3a]">
                                        Your meals, organized
                                    </p>
                                    <p className="mt-1 text-xs text-[#879187]">
                                        One simple place
                                    </p>
                                </div>
                            </div>

                            <div className="absolute -right-2 top-8 flex items-center gap-2 rounded-xl border border-[#e8ede5] bg-white px-4 py-3 shadow-lg md:-right-5">
                                <Sprout size={19} className="text-[#789777]" />
                                <span className="text-sm font-semibold text-[#49674d]">
                                    Fresh choices
                                </span>
                            </div>
                        </div>

                    </div>
                </section>

                {/* INTRO STRIP */}
                <section className="border-y border-[#e8ede5] bg-white py-8">
                    <div className="np-container grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-4">
                        <div className="flex items-center justify-center gap-3">
                            <Search className="text-[#789777]" size={22} />
                            <span className="font-semibold text-[#49674d]">Discover new recipes</span>
                        </div>
                        <div className="flex items-center justify-center gap-3">
                            <Clock3 className="text-[#789777]" size={22} />
                            <span className="font-semibold text-[#49674d]">Simplify meal planning</span>
                        </div>
                        <div className="flex items-center justify-center gap-3">
                            <Leaf className="text-[#789777]" size={22} />
                            <span className="font-semibold text-[#49674d]">Make informed food choices</span>
                        </div>
                    </div>
                </section>

                {/* FEATURES */}
                <section id="features" className="py-20 md:py-28">
                    <div className="np-container">

                        <div className="mx-auto mb-14 max-w-2xl text-center">
                            <p className="np-eyebrow">Everything in one place</p>
                            <h2 className="np-heading mt-4 text-4xl font-semibold text-[#263b2c] md:text-5xl">
                                Your food planning,
                                <span className="text-[#789777]"> made simple.</span>
                            </h2>
                            <p className="mt-5 leading-7 text-[#718075]">
                                All the tools you need to discover recipes,
                                organize meals and manage your everyday food routine.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <article
                                        key={feature.title}
                                        className="group rounded-[22px] border border-[#e8ede5] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#cfdfca] hover:shadow-[0_16px_40px_rgba(48,76,52,0.09)]"
                                    >
                                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f5ed] text-[#607f60] transition group-hover:bg-[#49674d] group-hover:text-white">
                                            <Icon size={25} />
                                        </div>

                                        <h3 className="text-lg font-bold text-[#344e3a]">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-[#718075]">
                                            {feature.description}
                                        </p>

                                        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#607f60]">
                                            Explore feature
                                            <ArrowRight
                                                size={16}
                                                className="transition group-hover:translate-x-1"
                                            />
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ABOUT / CTA */}
                <section id="about" className="pb-20 md:pb-28">
                    <div className="np-container">
                        <div className="relative overflow-hidden rounded-[30px] bg-[#344e3a] px-7 py-14 text-center md:px-16 md:py-20">
                            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/5" />
                            <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full border-[35px] border-white/5" />

                            <div className="relative mx-auto max-w-2xl">
                                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#dcebd5]">
                                    <Leaf size={28} />
                                </div>

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c4d8bd]">
                                    Make every meal count
                                </p>

                                <h2 className="np-heading mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl">
                                    A simpler way to bring your food routine together.
                                </h2>

                                <p className="mt-5 leading-7 text-[#d2ded0]">
                                    Start discovering recipes, planning meals and
                                    organizing your food journey with NutriPlan.
                                </p>

                                <Link
                                    to="/register"
                                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-[#344e3a] transition hover:-translate-y-1 hover:bg-[#edf3e9]"
                                >
                                    Get Started <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="border-t border-[#e8ede5] bg-white py-8">
                <div className="np-container flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <Link to="/" className="flex items-center gap-2">
                        <Leaf size={20} className="text-[#607f60]" />
                        <span className="font-extrabold text-[#344e3a]">NutriPlan</span>
                    </Link>

                    <p className="text-center text-sm text-[#879187]">
                        Discover. Plan. Enjoy. © {new Date().getFullYear()} NutriPlan.
                    </p>

                    <div className="flex gap-5 text-sm text-[#718075]">
                        <Link to="/login" className="hover:text-[#49674d]">Log in</Link>
                        <Link to="/register" className="hover:text-[#49674d]">Register</Link>
                    </div>
                </div>
            </footer>

        </div>
    );
}

export default Home;
