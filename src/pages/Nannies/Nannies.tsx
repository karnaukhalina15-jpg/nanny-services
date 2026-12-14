import { useEffect, useState } from "react";
import { getNannies } from "../../services/nannies";
import type { Nanny } from "../../types";
import Filters, { type FilterOption } from "../../components/Filters/Filters";
import NannyCard from "../../components/NannyCard/NannyCard";
import styles from "./Nannies.module.css";

const Nannies = () => {
  const [nannies, setNannies] = useState<Nanny[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<FilterOption>("A to Z");

  useEffect(() => {
    const fetchNannies = async () => {
      try {
        const data = await getNannies();
        setNannies(data);
      } catch (error) {
        console.error("Error fetching nannies:", error);
        setError("Failed to load nannies.");
      } finally {
        setLoading(false);
      }
    };

    fetchNannies();
  }, []);

  const filteredNannies = [...nannies];

  switch (filter) {
    case "A to Z":
      filteredNannies.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "Z to A":
      filteredNannies.sort((a, b) => b.name.localeCompare(a.name));
      break;

    case "Less than 10$":
      filteredNannies.splice(
        0,
        filteredNannies.length,
        ...nannies.filter((nanny) => nanny.price_per_hour < 10),
      );
      break;

    case "Greater than 10$":
      filteredNannies.splice(
        0,
        filteredNannies.length,
        ...nannies.filter((nanny) => nanny.price_per_hour > 10),
      );
      break;

    case "Popular":
      filteredNannies.sort((a, b) => b.rating - a.rating);
      break;

    case "Not popular":
      filteredNannies.sort((a, b) => a.rating - b.rating);
      break;

    case "Show all":
      break;
  }

  if (loading) {
    return <p>Loading nannies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Filters onFilterChange={setFilter} />

        <div className={styles.list}>
          {filteredNannies.map((nanny) => (
            <NannyCard key={nanny.id} nanny={nanny} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Nannies;
