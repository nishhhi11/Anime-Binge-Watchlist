import { createContext, useContext, useState } from "react";

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
    const [watchlist, setWatchlist] = useState([]);

    const addToWatchlist = (anime) => {
        setWatchlist((prev) => {
            // Prevent duplicates using title as key
            if (prev.some((item) => item.title === anime.title)) {
                return prev;
            }
            return [...prev, anime];
        });
    };

    const removeFromWatchlist = (title) => {
        setWatchlist((prev) => prev.filter((item) => item.title !== title));
    };

    const clearWatchlist = () => {
        setWatchlist([]);
    };

    const isInWatchlist = (title) => {
        return watchlist.some((item) => item.title === title);
    };

    return (
        <WatchlistContext.Provider
            value={{ 
                watchlist, 
                addToWatchlist, 
                removeFromWatchlist, 
                clearWatchlist,
                isInWatchlist 
            }}
        >
            {children}
        </WatchlistContext.Provider>
    );
};

export const useWatchlist = () => useContext(WatchlistContext);