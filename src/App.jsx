import { useEffect, useState } from "react";
import { useWatchlist } from "./Context/WatchlistContext";
import AnimeCard from "./Components/AnimeCard";
import Navbar from "./Components/Navbar";
import { Button } from "./Components/ui/Button";
import { Badge } from "./Components/ui/Badge";
import { Card } from "./Components/ui/Card";
import { Search, Trash2, Tv, X, Sparkles } from "lucide-react";

// Stable configuration for falling sakura blossoms to prevent restart on re-renders
const PETALS = Array.from({ length: 38 }).map((_, i) => {
  const paths = [
    // Petal shape 1
    "M15 4 C18 9, 23 14, 15 25 C7 14, 12 9, 15 4 Z",
    // Petal shape 2
    "M15 3 C19 8, 24 15, 16 26 C6 15, 10 9, 15 3 Z",
    // 5-petal Blossom/Flower shape
    "M12 8.5c0.5-1.5,2-2.5,3.5-2c1.2,0.4,1.8,1.7,1.5,3c-0.2,0.8-0.7,1.5-1.5,1.8c1,0.5,1.8,1.5,1.8,2.7c0,1.2-0.8,2.3-2,2.5c-0.8,0.1-1.6-0.2-2.2-0.7c-0.6,0.5-1.4,0.8-2.2,0.7c-1.2-0.2-2-1.3-2-2.5c0-1.2,0.8-2.2,1.8-2.7C9.4,10.8,8.9,10.1,8.7,9.3c-0.3-1.3,0.3-2.6,1.5-3C11.7,6,11.7,7,12,8.5z"
  ];
  return {
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 16}s`,
    duration: `${12 + Math.random() * 16}s`,
    scale: 0.18 + Math.random() * 0.24, // Small blossom size
    opacity: 0.25 + Math.random() * 0.45,
    horizontal: `${-150 + Math.random() * 300}px`,
    path: paths[i % paths.length]
  };
});

function App() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [activeTab, setActiveTab] = useState("Home");
  const [weeklyProgress, setWeeklyProgress] = useState(2);
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => setIsDark(d => !d);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  const { watchlist, addToWatchlist, removeFromWatchlist, clearWatchlist } = useWatchlist();

  useEffect(() => {
    fetch("/anime.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch anime data");
        }
        return res.json();
      })
      .then((data) => {
        setAnimeList(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching anime data:", err);
        setLoading(false);
      });
  }, []);

  // Get all unique genres for filter pills
  const allGenres = ["All", ...new Set(
    animeList.flatMap((anime) => 
      anime.genre ? anime.genre.split(",").map((g) => g.trim()) : []
    )
  )];

  // Filter shows based on search and genre filter
  const filteredAnime = animeList.filter((anime) => {
    const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === "All" || 
      (anime.genre && anime.genre.split(",").map(g => g.trim()).includes(selectedGenre));
    return matchesSearch && matchesGenre;
  });

  const totalWatchlistEpisodes = watchlist.reduce(
    (sum, anime) => sum + anime.episodes,
    0
  );

  // Dynamic genre distribution for watchlist
  const genreStats = {};
  watchlist.forEach((anime) => {
    if (anime.genre) {
      anime.genre.split(",").forEach((g) => {
        const name = g.trim();
        genreStats[name] = (genreStats[name] || 0) + 1;
      });
    }
  });

  const sortedGenres = Object.entries(genreStats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // top 5 genres in watchlist

  // Calculate weighted average rating
  const avgRating = watchlist.length > 0
    ? (watchlist.reduce((sum, anime) => sum + (anime.rating || 0), 0) / watchlist.length).toFixed(1)
    : "0.0";

  // Recommendation engine: pick a high-rating anime not in the watchlist
  const recommendedAnime = animeList
    .filter((anime) => !watchlist.some((w) => w.title === anime.title))
    .sort((a, b) => b.rating - a.rating)[0]; // highest rated first

  return (
    <div className={`min-h-screen text-[#5c4a52] flex flex-col font-sans selection:bg-pink-200 selection:text-[#3d222d] transition-colors duration-500 relative overflow-hidden ${
      isDark
        ? "bg-gradient-to-br from-[#1a0e1f] via-[#2a1b2c] to-[#331a3d] text-[#e0d0e0]"
        : "bg-gradient-to-br from-[#fff0f3] via-[#fffafd] to-[#f7f5fa]"
    }`}>
      
      {/* Falling Sakura Petals Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {PETALS.map((petal) => (
          <div
            key={petal.id}
            className="absolute top-[-10%] animate-sakura-fall"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              opacity: petal.opacity,
              transform: `scale(${petal.scale})`,
              "--horizontal-drift": petal.horizontal,
            }}
          >
            <svg className="w-5 h-5 text-pink-300 fill-current opacity-80" viewBox="0 0 30 30">
              <path d={petal.path} />
            </svg>
          </div>
        ))}
      </div>

      {/* Decorative Pastel Orbs / Bokeh */}
      <div className={`absolute top-[15%] left-[-10%] w-[40vw] h-[40vw] rounded-full pointer-events-none blur-[120px] animate-orb-1 ${
        isDark ? "bg-purple-900/30" : "bg-pink-200/25"
      }`} />
      <div className={`absolute bottom-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full pointer-events-none blur-[100px] animate-orb-2 ${
        isDark ? "bg-pink-900/25" : "bg-rose-200/30"
      }`} />
      <div className={`absolute top-[60%] left-[20%] w-[25vw] h-[25vw] rounded-full pointer-events-none blur-[90px] ${
        isDark ? "bg-violet-900/20" : "bg-pink-100/20"
      }`} />

      {/* Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} isDark={isDark} toggleDark={toggleDark} />

      {/* Main Dashboard Content */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-6 py-10 z-10 relative">
        
        {/* Title Header Section */}
        <div className={`mb-10 border-b pb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${
          isDark ? "border-purple-900/30" : "border-pink-100/30"
        }`}>
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-1.5 font-mono">
              03/04 ─ SAKURA ARCHIVE
            </span>
            <h1 className={`text-4xl font-extrabold tracking-tight leading-none ${
              isDark ? "text-[#f2e0ff]" : "text-[#3d222d]"
            }`}>
              {activeTab === "Home" && "Cherry Blossom."}
              {activeTab === "Catalog" && "Anime Library."}
              {activeTab === "Watchlist" && "Watchlist Queue."}
              {activeTab === "Overview" && "System Metrics."}
            </h1>
            <p className="text-neutral-500 text-sm max-w-xl leading-relaxed">
              {activeTab === "Home" && "A curated catalog tracker inspired by Japanese cherry blossoms and soft butterflies. Keep watch over your active anime series and manage items in your binging database."}
              {activeTab === "Catalog" && "Explore the complete archives of cataloged series. Filter by genre categories or use live search keywords to discover new entries to track."}
              {activeTab === "Watchlist" && "Your designated tracking database. Monitor queued episodes, verify binge-watching states, and delete records once completed."}
              {activeTab === "Overview" && "Analytical details and metrics regarding your current viewing archive. Access information regarding genres, total hours, and recommendations."}
            </p>
          </div>

          {/* Search bar row (Only display for Home or Catalog views) */}
          {(activeTab === "Home" || activeTab === "Catalog") && (
            <div className="flex flex-col sm:flex-row gap-4 items-center w-full lg:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />
                <input
                  type="text"
                  placeholder="Search catalog..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-full border focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all shadow-sm ${
                    isDark
                      ? "border-purple-800/30 bg-[#1a0830]/80 text-[#f0d8ff] placeholder:text-purple-400/50"
                      : "border-pink-200/40 bg-white/60 text-[#3d222d] placeholder:text-neutral-400"
                  }`}
                />
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Tab Views */}
        
        {/* VIEW 1: Home View (Dashboard split layout) */}
        {activeTab === "Home" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Catalog List (8 Columns) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Genre Filters Row */}
              <div className="flex flex-wrap gap-2 py-1">
                {allGenres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border genre-pill-inactive ${
                      selectedGenre === genre
                        ? "bg-accent text-white border-transparent shadow-[0_4px_12px_rgba(224,90,136,0.25)]"
                        : isDark
                          ? "bg-[#1e0a30]/70 text-[#c08abe] border-purple-800/30 hover:bg-[#2e1048]/80 hover:text-[#f0d8ff]"
                          : "bg-white/60 text-[#5c4a52] border-pink-100/30 hover:bg-[#fffcfd] hover:text-[#3d222d]"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>

              {/* Catalog Grid */}
              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 space-y-4">
                  <div className="w-8 h-8 border-2 border-accent border-t-transparent animate-spin rounded-full" />
                  <p className="text-xs text-neutral-400 font-mono">LOADING CLASSIFIED DATA...</p>
                </div>
              ) : filteredAnime.length === 0 ? (
                <div className="border border-pink-100/30 bg-white/40 rounded-3xl p-12 text-center shadow-sm">
                  <p className="text-[#5c4a52] text-sm font-semibold uppercase tracking-wider">No matching archives found</p>
                  <Button 
                    variant="link" 
                    onClick={() => { setSearchQuery(""); setSelectedGenre("All"); }}
                    className="mt-2 text-accent font-bold"
                  >
                    Reset filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {filteredAnime.map((anime) => (
                    <AnimeCard key={anime.id} anime={anime} />
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Sidebar (Watchlist records) */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
              <Card id="watchlist" className={`p-6 relative rounded-3xl shadow-[0_8px_30px_rgba(224,90,136,0.04)] backdrop-blur-xl border ${
                isDark
                  ? "bg-[#140830]/85 border-purple-900/20"
                  : "border-white/80 bg-white/55"
              }`}>
                
                <div className={`flex items-center justify-between border-b pb-4 mb-4 ${
                  isDark ? "border-purple-900/30" : "border-pink-100/30"
                }`}>
                  <h3 className={`text-xs font-extrabold tracking-widest uppercase flex items-center gap-1.5 font-sans ${
                    isDark ? "text-[#f2e0ff]" : "text-[#3d222d]"
                  }`}>
                    <Tv className="w-4 h-4 text-accent" />
                    Watchlist Records
                  </h3>
                  <Badge variant="glow" className="font-sans text-[9px] px-2.5 py-0.5 rounded-full">
                    {watchlist.length} QUEUED
                  </Badge>
                </div>

                {/* Watchlist queue list */}
                {watchlist.length === 0 ? (
                  <div className="text-center py-12 px-4 space-y-3 font-sans">
                    <div className="mx-auto w-10 h-10 rounded-full bg-pink-50/50 flex items-center justify-center text-pink-300">
                      <Tv className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-neutral-500">NO ACTIVE RECORDS</h4>
                      <p className="text-[10px] text-neutral-400 mt-1 leading-relaxed">
                        Add anime catalog items to build your tracking archives.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    
                    {/* Watchlist items */}
                    <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                      {watchlist.map((anime) => (
                        <div 
                          key={anime.id} 
                          className={`watchlist-item group/item flex items-center justify-between p-3 border rounded-2xl transition-all duration-200 ${
                            isDark
                              ? "border-purple-900/20 bg-[#1e0a38]/60 hover:border-pink-800/30 hover:bg-[#2a0e50]/70"
                              : "border-pink-100/30 hover:border-pink-200/50 bg-white/45"
                          }`}
                        >
                          <div className="min-w-0 flex-1 pr-2 font-sans">
                            <h4 className={`font-bold text-xs truncate group-hover/item:text-accent transition-colors ${
                              isDark ? "text-[#f0d8ff]" : "text-[#3d222d]"
                            }`}>
                              {anime.title}
                            </h4>
                            <div className="flex items-center gap-2 mt-1 text-[9px] text-neutral-450 font-bold">
                              <span>{anime.episodes} EPS</span>
                              <span>•</span>
                              <span className="truncate">{anime.genre.split(",")[0]}</span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromWatchlist(anime.title)}
                            className="h-7 w-7 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                            title={`Delete record`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    {/* Summaries in Sakura flower layout style */}
                    <div className={`border-t pt-4 space-y-3 font-sans text-[11px] uppercase tracking-wide ${
                      isDark ? "border-purple-900/30" : "border-pink-100/30"
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-550 font-bold">✿ QUEUED EPISODES :</span>
                        <span className="text-accent font-bold text-xs pl-2">{totalWatchlistEpisodes} EPISODES</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-550 font-bold">✿ TOTAL ARCHIVES :</span>
                        <span className="text-[#3d222d] text-xs pl-2">{watchlist.length} SHOWS</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-neutral-550 font-bold">✿ TRACKER STATUS :</span>
                        <span className="text-pink-600 text-xs pl-2 flex items-center gap-1">
                          ACTIVE BINGE
                          <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                        </span>
                      </div>
                    </div>

                    {/* Clear Button */}
                    <div className="pt-2">
                      <Button
                        variant="cyber"
                        onClick={clearWatchlist}
                        className="w-full text-[10px] font-bold py-2 border-red-200 text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-300 flex items-center justify-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Wipe Watchlist Records
                      </Button>
                    </div>

                  </div>
                )}
              </Card>
            </div>
            
          </div>
        )}

        {/* VIEW 2: Catalog View (Full-width grid) */}
        {activeTab === "Catalog" && (
          <div className="space-y-6">
            {/* Genre Filters Row */}
            <div className="flex flex-wrap gap-2 py-1">
              {allGenres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                    selectedGenre === genre
                      ? "bg-accent text-white border-transparent shadow-[0_4px_12px_rgba(224,90,136,0.25)]"
                      : isDark
                        ? "bg-[#1e0a30]/70 text-[#c08abe] border-purple-800/30 hover:bg-[#2e1048]/80 hover:text-[#f0d8ff]"
                        : "bg-white/60 text-[#5c4a52] border-pink-100/30 hover:bg-[#fffcfd] hover:text-[#3d222d]"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {/* Full Width Catalog Grid */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-4">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent animate-spin rounded-full" />
                <p className="text-xs text-neutral-400 font-mono">LOADING CLASSIFIED DATA...</p>
              </div>
            ) : filteredAnime.length === 0 ? (
              <div className="border border-pink-100/30 bg-white/40 rounded-3xl p-12 text-center shadow-sm">
                <p className="text-[#5c4a52] text-sm font-semibold uppercase tracking-wider">No matching archives found</p>
                <Button 
                  variant="link" 
                  onClick={() => { setSearchQuery(""); setSelectedGenre("All"); }}
                  className="mt-2 text-accent font-bold"
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredAnime.map((anime) => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: Watchlist View (Dedicated details layout) */}
        {activeTab === "Watchlist" && (
          <div className="space-y-8">
            {/* Watchlist Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-pink-50/50 text-accent rounded-2xl">
                  <Tv className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Total Shows</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">{watchlist.length}</p>
                </div>
              </Card>
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-rose-50/50 text-pink-600 rounded-2xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Episodes Queued</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">{totalWatchlistEpisodes}</p>
                </div>
              </Card>
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-purple-50/50 text-purple-600 rounded-2xl">
                  <span className="text-lg font-bold">✿</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Estimated Watchtime</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">
                    {Math.floor((totalWatchlistEpisodes * 23) / 60)}h {Math.round((totalWatchlistEpisodes * 23) % 60)}m
                  </p>
                </div>
              </Card>
            </div>

            {/* Watchlist Queue List */}
            {watchlist.length === 0 ? (
              <div className="border border-pink-100/30 bg-white/40 rounded-3xl p-16 text-center shadow-sm max-w-xl mx-auto space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-pink-50/50 flex items-center justify-center text-pink-300">
                  <Tv className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-[#3d222d]">NO ACTIVE WATCHLIST RECORDS</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
                    Your queue is currently empty. Explore the catalog archives and click "Add to Watchlist" to start tracking.
                  </p>
                </div>
                <Button 
                  onClick={() => setActiveTab("Catalog")}
                  className="bg-accent text-white hover:bg-accent-hover rounded-full px-6 py-2 text-xs font-bold"
                >
                  Browse Catalog
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border border-pink-100/20 bg-white/45 rounded-3xl shadow-sm backdrop-blur-md overflow-hidden">
                  <div className="divide-y divide-pink-100/20">
                    {watchlist.map((anime) => (
                      <div 
                        key={anime.id} 
                        className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-white/40 transition-colors animate-fade-in"
                      >
                        {/* Left: Thumbnail & Details */}
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <img 
                            src={anime.image} 
                            alt={anime.title}
                            className="w-18 h-18 object-cover rounded-2xl border border-pink-200/20 shadow-sm flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <h4 className="font-extrabold text-sm text-[#3d222d] truncate">
                                {anime.title}
                              </h4>
                              {anime.japaneseTitle && (
                                <span className="text-[10px] text-neutral-400 font-bold font-mono">
                                  {anime.japaneseTitle}
                                </span>
                              )}
                            </div>
                            <p className="text-neutral-450 text-[10px] font-medium mt-0.5">
                              Studio: <span className="font-bold">{anime.studio || "Unknown"}</span> • Rating: <span className="font-bold text-amber-500">★ {anime.rating || "N/A"}</span>
                            </p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {anime.genre.split(",").map((g) => (
                                <Badge key={g} variant="default" className="text-[8px] px-2 py-0.5 font-bold uppercase tracking-wider">
                                  {g.trim()}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right: Episodes & Delete Action */}
                        <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-pink-100/20 pt-3 sm:pt-0">
                          <div className="text-left sm:text-right">
                            <span className="text-xs font-bold text-accent font-mono block">
                              {anime.episodes} EPS
                            </span>
                            <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block">
                              Queued Duration
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromWatchlist(anime.title)}
                            className="h-9 w-9 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all border border-pink-100/20"
                            title="Remove record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    variant="cyber"
                    onClick={clearWatchlist}
                    className="text-[10px] font-bold px-6 py-2.5 border-red-200 text-red-600 hover:text-red-700 hover:bg-red-50 hover:border-red-300 flex items-center gap-1.5 rounded-full"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Wipe Watchlist Records
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: Overview View (Analytical dashboard) */}
        {activeTab === "Overview" && (
          <div className="space-y-8">
            {/* Overview Analytics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-pink-50/50 text-accent rounded-2xl">
                  <Tv className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Watchlist Size</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">{watchlist.length} Shows</p>
                </div>
              </Card>
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-rose-50/50 text-pink-600 rounded-2xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Episodes Left</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">{totalWatchlistEpisodes} EP</p>
                </div>
              </Card>
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-purple-50/50 text-purple-600 rounded-2xl">
                  <span className="text-lg font-bold">✿</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Binge Duration</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">
                    {Math.floor((totalWatchlistEpisodes * 23) / 60)}h {Math.round((totalWatchlistEpisodes * 23) % 60)}m
                  </p>
                </div>
              </Card>
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex items-center gap-4">
                <div className="p-3 bg-amber-50/50 text-amber-500 rounded-2xl">
                  <span className="text-lg font-bold">★</span>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Watchlist Rating</p>
                  <p className="text-2xl font-extrabold text-[#3d222d]">{avgRating} / 5.0</p>
                </div>
              </Card>
            </div>

            {/* Graphs and Goals Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Genre Distribution Card */}
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-extrabold tracking-widest text-[#3d222d] uppercase mb-4 flex items-center gap-1.5 font-sans">
                    <span>✿</span> Genre Distribution
                  </h3>
                  {watchlist.length === 0 ? (
                    <div className="py-8 text-center text-xs text-neutral-450 font-sans">
                      Add shows to your watchlist to map genre analytics.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sortedGenres.map(([genre, count]) => {
                        const pct = Math.round((count / watchlist.length) * 100);
                        return (
                          <div key={genre} className="space-y-1">
                            <div className="flex justify-between items-center text-[10px] font-bold text-neutral-500 uppercase tracking-wide">
                              <span>{genre}</span>
                              <span>{count} {count === 1 ? 'Show' : 'Shows'} ({pct}%)</span>
                            </div>
                            <div className="h-2 w-full bg-pink-100/40 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-accent rounded-full transition-all duration-500" 
                                style={{ width: `${pct}%` }} 
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Card>

              {/* Weekly Target Progress Card */}
              <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md">
                <h3 className="text-xs font-extrabold tracking-widest text-[#3d222d] uppercase mb-4 flex items-center gap-1.5 font-sans">
                  <span>✿</span> Weekly Binge Goal
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-neutral-450 uppercase tracking-wider">Target: 5 Episodes</p>
                      <p className="text-xs text-neutral-450 mt-1">Track your progress during this week's binge sessions.</p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-extrabold text-accent font-mono">{weeklyProgress}</span>
                      <span className="text-neutral-400 font-mono text-sm"> / 5</span>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="h-3 w-full bg-pink-100/40 rounded-full overflow-hidden relative">
                    <div 
                      className="h-full bg-gradient-to-r from-pink-400 to-accent rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((weeklyProgress / 5) * 100, 100)}%` }}
                    />
                  </div>

                  {/* Buttons to increment/decrement */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setWeeklyProgress(p => Math.max(0, p - 1))}
                      className="px-3.5 py-1.5 border border-pink-200/50 bg-white/60 hover:bg-[#fff0f3] text-xs font-extrabold text-neutral-500 hover:text-accent rounded-full transition-all cursor-pointer"
                    >
                      - Episode
                    </button>
                    <button
                      onClick={() => setWeeklyProgress(p => p + 1)}
                      className="px-3.5 py-1.5 border border-transparent bg-accent hover:bg-accent-hover text-xs font-extrabold text-white rounded-full transition-all shadow-[0_4px_12px_rgba(224,90,136,0.15)] cursor-pointer"
                    >
                      + Episode
                    </button>
                    {weeklyProgress >= 5 && (
                      <span className="text-[9px] font-bold text-pink-600 bg-pink-50 border border-pink-200/30 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 animate-pulse">
                        Goal Met! <Sparkles className="w-3 h-3 text-pink-400" />
                      </span>
                    )}
                  </div>
                </div>
              </Card>

            </div>

            {/* Sakura Picks Recommendation Section */}
            <div className="mt-8">
              <h3 className="text-xs font-extrabold tracking-widest text-[#3d222d] uppercase mb-4 flex items-center gap-1.5 font-sans">
                <Sparkles className="w-4 h-4 text-accent" />
                Sakura Picks ─ Discovery Recommendations
              </h3>

              {recommendedAnime ? (
                <Card className="p-6 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md relative overflow-hidden">
                  {/* Decorative background visual */}
                  <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 pointer-events-none select-none hidden md:block">
                    <span className="text-[120px] font-bold">✿</span>
                  </div>

                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <img 
                      src={recommendedAnime.image} 
                      alt={recommendedAnime.title}
                      className="w-full md:w-32 h-44 object-cover rounded-2xl border border-pink-200/20 shadow-md flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="bg-pink-50 text-accent text-[8px] font-extrabold px-2 py-0.5 border border-pink-200/30 rounded-full uppercase tracking-wider">
                            RECOMMENDED ARCHIVE
                          </span>
                          <span className="text-amber-500 font-bold text-xs flex items-center gap-0.5">
                            ★ {recommendedAnime.rating}
                          </span>
                        </div>
                        <h4 className="text-xl font-extrabold text-[#3d222d] mt-1 flex items-baseline gap-2 flex-wrap">
                          {recommendedAnime.title}
                          {recommendedAnime.japaneseTitle && (
                            <span className="text-xs text-neutral-450 font-normal font-mono">
                              ({recommendedAnime.japaneseTitle})
                            </span>
                          )}
                        </h4>
                        <p className="text-neutral-450 text-[10px] font-bold uppercase mt-0.5 tracking-wider">
                          Studio: {recommendedAnime.studio} • {recommendedAnime.episodes} Episodes
                        </p>
                      </div>

                      <p className="text-neutral-500 text-xs leading-relaxed max-w-2xl">
                        {recommendedAnime.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {recommendedAnime.genre.split(",").map((g) => (
                          <Badge key={g} variant="default" className="text-[8px] px-2 py-0.5 font-bold uppercase tracking-wider">
                            {g.trim()}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0 w-full md:w-auto">
                      <Button
                        onClick={() => addToWatchlist(recommendedAnime)}
                        className="w-full bg-[#e05a88] hover:bg-[#c43f6c] text-white text-xs font-bold px-6 py-3 rounded-full shadow-[0_4px_12px_rgba(224,90,136,0.15)] flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Tv className="w-4 h-4" />
                        Add to Watchlist
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="p-8 border-white/80 bg-white/55 shadow-sm rounded-3xl backdrop-blur-md text-center">
                  <p className="text-xs text-neutral-450 font-bold uppercase tracking-wide">
                    ✿ YOU HAVE QUEUED ALL AVAILABLE CATALOG ARCHIVES! AMAZING!
                  </p>
                </Card>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;