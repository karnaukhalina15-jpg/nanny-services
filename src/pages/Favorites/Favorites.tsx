import { useEffect, useState } from "react";

import { getAllNannies } from "../../services/nannies";
import { useFavorites } from "../../hooks/useFavorites";
import type { Nanny } from "../../types";
import Header from "../../components/Header/Header";

import NannyCard from "../../components/NannyCard/NannyCard";

import styles from "./Favorites.module.css";

const Favorites = () => {
  const { favorites, loading: favoritesLoading } = useFavorites();

  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNannies = async () => {
      try {
        const data = await getAllNannies();
        setNannies(data);
      } catch (error) {
        console.error("Error fetching nannies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNannies();
  }, []);

  const favoriteNannies = nannies.filter((nanny) =>
    favorites.includes(nanny.id),
  );

  if (favoritesLoading || loading) {
    return <p>Loading favorites...</p>;
  }

  return (
    <main className={styles.page}>
      <Header />
      <section className={styles.favorites}>
        <div className={styles.container}>
          <h1 className={styles.title}>Favorites</h1>

          {favoriteNannies.length === 0 ? (
            <p>You haven't added any nannies to your favorites yet.</p>
          ) : (
            <div className={styles.list}>
              {favoriteNannies.map((nanny) => (
                <NannyCard key={nanny.id} nanny={nanny} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Favorites;
