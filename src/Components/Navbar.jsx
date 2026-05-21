import React, { useState } from "react";
import { useWatchlist } from "../Context/WatchlistContext";
import { Menu, X, Sparkles, Tv, Sun, Moon } from "lucide-react";

const Navbar = ({ activeTab = "Home", setActiveTab, isDark, toggleDark }) => {
    const { watchlist } = useWatchlist();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const totalEpisodes = watchlist.reduce(
        (sum, anime) => sum + anime.episodes,
        0
    );

    return (
        <header className={`sticky top-0 z-50 w-full border-b transition-colors duration-500 backdrop-blur-lg ${
            isDark
                ? "border-purple-900/30 bg-[#1a0e1f]/80"
                : "border-pink-100/20 bg-white/45"
        }`}>
            <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
                
                {/* Logo and Avatar (Shinobu style) */}
                <div 
                    className="flex items-center gap-3 cursor-pointer"
                    onClick={() => setActiveTab && setActiveTab("Home")}
                >
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-pink-200 shadow-sm">
                        <img 
                            src="https://images.unsplash.com/photo-1578632767115-351597cf2477?w=100&q=80" 
                            alt="BingeBox Avatar" 
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <span className={`text-sm font-extrabold tracking-wider flex items-center gap-1 ${
                            isDark ? "text-pink-200" : "text-[#2d2a45]"
                        }`}>
                        BingeBox
                        <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                    </span>
                </div>

                {/* Elegant Text Links */}
                <nav className="hidden md:flex items-center gap-8 h-full">
                    {[
                        { name: "Home", id: "Home" },
                        { name: "Catalog", id: "Catalog" },
                        { name: "Watchlist", id: "Watchlist" },
                        { name: "Overview", id: "Overview" }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab && setActiveTab(tab.id)}
                            className={`text-xs font-bold uppercase tracking-widest transition-all font-sans cursor-pointer py-1 border-b-2 ${
                                activeTab === tab.id
                                    ? "text-accent border-accent"
                                    : isDark
                                        ? "text-pink-300/60 border-transparent hover:text-pink-200 hover:border-pink-700/40"
                                        : "text-neutral-450 border-transparent hover:text-accent hover:border-pink-200/40"
                            }`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </nav>

                {/* Right side: Theme Toggle + Queued Episodes Stats */}
                <div className="flex items-center gap-3">
                    {/* Dark/Light Mode Toggle */}
                    <button
                        onClick={toggleDark}
                        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        className={`p-2 rounded-full transition-all duration-300 border ${
                            isDark
                                ? "bg-[#2a1b2c] border-pink-400/30 text-yellow-300 hover:bg-[#3a2542] hover:text-yellow-200"
                                : "bg-pink-50 border-pink-200/40 text-amber-500 hover:bg-pink-100 hover:text-amber-600"
                        }`}
                    >
                        {isDark
                            ? <Sun className="w-4 h-4" />
                            : <Moon className="w-4 h-4" />}
                    </button>

                    <div className="flex items-center gap-2 bg-accent text-white px-4 py-1.5 rounded-full text-xs font-bold font-sans shadow-[0_4px_12px_rgba(224,90,136,0.15)]">
                        <Tv className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Episodes:</span>
                        <span className="font-mono">
                            {totalEpisodes}
                        </span>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-1.5 text-neutral-500 hover:text-pink-600 hover:bg-pink-100/30 rounded-full transition-all"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-pink-100/10 bg-white/95 backdrop-blur-md px-6 py-4 space-y-3 font-sans shadow-sm flex flex-col items-start">
                    {[
                        { name: "Home", id: "Home" },
                        { name: "Catalog", id: "Catalog" },
                        { name: "Watchlist", id: "Watchlist" },
                        { name: "Overview", id: "Overview" }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => {
                                setActiveTab && setActiveTab(tab.id);
                                setMobileMenuOpen(false);
                            }}
                            className={`block w-full text-left py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                                activeTab === tab.id ? "text-accent font-bold" : "text-neutral-450 hover:text-accent"
                            }`}
                        >
                            {tab.name}
                        </button>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Navbar;