import { createContext, useEffect, useState, type ReactNode } from "react";

import { useAuth } from "../hooks/useAuth";

import {
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/favorites";

export interface FavoritesContextType {
  favorites: string[];
  loading: boolean;
  toggleFavorite: (nannyId: string) => Promise<void>;
}

export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider = ({ children }: FavoritesProviderProps) => {
  const { user } = useAuth();

  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const data = await getFavorites(user.uid);
        setFavorites(data);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [user]);

  const toggleFavorite = async (nannyId: string) => {
    if (!user) {
      return;
    }

    const isFavorite = favorites.includes(nannyId);

    if (isFavorite) {
      await removeFavorite(user.uid, nannyId);
      setFavorites((prev) => prev.filter((id) => id !== nannyId));
    } else {
      await addFavorite(user.uid, nannyId);
      setFavorites((prev) => [...prev, nannyId]);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, loading, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};
