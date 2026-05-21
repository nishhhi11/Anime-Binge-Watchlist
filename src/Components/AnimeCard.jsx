import React, { useState } from "react";
import { Card, CardContent } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { useWatchlist } from "../Context/WatchlistContext";
import { Plus, Check, Tv, Star, X } from "lucide-react";

const AnimeCard = ({ anime }) => {
    const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
    const added = isInWatchlist(anime.title);
    const [isHovered, setIsHovered] = useState(false);

    // Split genre string into array for separate badges
    const genres = anime.genre ? anime.genre.split(",").map(g => g.trim()) : [];

    // Helper to generate rating stars
    const renderStars = (rating) => {
        const stars = [];
        const floor = Math.floor(rating);
        for (let i = 0; i < 5; i++) {
            stars.push(
                <Star 
                    key={i} 
                    className={`w-3 h-3 ${i < floor ? "fill-amber-400 text-amber-400" : "text-neutral-200"}`} 
                />
            );
        }
        return stars;
    };

    return (
        <Card className="anime-card w-full flex flex-col h-full rounded-3xl p-3 border border-white/70 bg-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:translate-y-[-4px] hover:shadow-[0_16px_40px_rgba(224,90,136,0.12)]">
            
            {/* Anime Cover Image / Card Media */}
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-neutral-100 rounded-2xl border border-purple-100/10">
                {anime.image ? (
                    <img 
                        src={anime.image} 
                        alt={anime.title}
                        className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-350 bg-white">
                        <Tv className="w-8 h-8 stroke-[1.2]" />
                    </div>
                )}
                
                {/* Episodes badge top-right */}
                <div className="absolute top-3 right-3 z-10">
                    <Badge variant="glow" className="badge-glow text-[9px] font-sans">
                        {anime.episodes} EPS
                    </Badge>
                </div>

                {/* Studio badge bottom-left */}
                {anime.studio && (
                    <div className="absolute bottom-2.5 left-3 z-10">
                        <span className="text-[9px] uppercase font-sans font-extrabold tracking-wider text-pink-700 px-2.5 py-0.5 rounded-full bg-white/90 shadow-sm border border-pink-100/25">
                            {anime.studio}
                        </span>
                    </div>
                )}
            </div>

            <CardContent className="flex flex-col flex-1 p-4 pt-4 space-y-4 justify-between">
                <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                            <h2 className="text-[14px] font-extrabold text-[#2d2a45] group-hover:text-accent transition-colors truncate">
                                {anime.title}
                            </h2>
                            {anime.japaneseTitle && (
                                <p className="text-[9px] text-neutral-400 font-bold font-mono truncate leading-none mt-0.5">
                                    {anime.japaneseTitle}
                                </p>
                            )}
                        </div>
                        
                        {/* Rating Display */}
                        <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
                            {renderStars(anime.rating || 4.5)}
                        </div>
                    </div>

                    {/* Genres Row */}
                    <div className="flex flex-wrap gap-1">
                        {genres.map((g, idx) => (
                            <Badge key={idx} variant="outline" className="badge-default text-[8px] py-0 px-2 font-bold uppercase tracking-wider">
                                {g}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Add to Watchlist Button */}
                <div className="pt-1">
                    {added ? (
                        <Button 
                            onClick={() => removeFromWatchlist(anime.title)}
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            className={`w-full transition-all duration-300 font-extrabold tracking-wider text-[10px] py-2 border shadow-sm ${
                                isHovered 
                                    ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100/40" 
                                    : "bg-pink-50 text-pink-700 border-pink-150/40"
                            }`}
                        >
                            {isHovered ? (
                                <>
                                    <X className="w-3.5 h-3.5 mr-2 stroke-[2.5]" />
                                    Remove Watchlist
                                </>
                            ) : (
                                <>
                                    <Check className="w-3.5 h-3.5 mr-2 stroke-[2.5]" />
                                    Added to Watchlist
                                </>
                            )}
                        </Button>
                    ) : (
                        <Button 
                            onClick={() => addToWatchlist(anime)}
                            className="w-full bg-accent hover:bg-accent-hover text-white font-extrabold tracking-wider text-[10px] py-2"
                        >
                            <Plus className="w-3.5 h-3.5 mr-2 stroke-[2.5]" />
                            Add to Watchlist
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default AnimeCard;