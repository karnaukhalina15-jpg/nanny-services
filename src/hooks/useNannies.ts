import { useEffect, useState } from "react";
import { getNanniesPage } from "../services/nannies";
import type { Nanny } from "../types";

const PAGE_SIZE = 3;

export const useNannies = () => {
  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");
  const [lastId, setLastId] = useState<string | undefined>();

  useEffect(() => {
    const fetchNannies = async () => {
      try {
        const data = await getNanniesPage();

        setNannies(data);
        setLastId(data[data.length - 1]?.id);
        setHasMore(data.length === PAGE_SIZE);
      } catch (error) {
        console.error("Error fetching nannies:", error);
        setError("Failed to load nannies.");
      } finally {
        setLoading(false);
      }
    };

    fetchNannies();
  }, []);

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore || nannies.length === 0) return;

    setLoadingMore(true);

    try {
      const nextNannies = await getNanniesPage(lastId);

      setNannies((prev) => [...prev, ...nextNannies]);
      setLastId(nextNannies[nextNannies.length - 1]?.id ?? lastId);
      setHasMore(nextNannies.length === PAGE_SIZE);
    } catch (error) {
      console.error("Error loading more nannies:", error);
      setError("Failed to load more nannies.");
    } finally {
      setLoadingMore(false);
    }
  };

  return {
    nannies,
    loading,
    loadingMore,
    hasMore,
    error,
    handleLoadMore,
  };
};
