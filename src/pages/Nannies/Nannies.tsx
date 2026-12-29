import { useState } from "react";
import { useNannies } from "../../hooks/useNannies";
import Header from "../../components/Header/Header";
import Loader from "../../components/Loader/Loader";
import { sortNannies } from "../../utils/sortNannies";
import Filters, { type FilterOption } from "../../components/Filters/Filters";
import NannyCard from "../../components/NannyCard/NannyCard";
import styles from "./Nannies.module.css";

const Nannies = () => {
  const { nannies, loading, loadingMore, hasMore, error, handleLoadMore } =
    useNannies();

  const [filter, setFilter] = useState<FilterOption>("Show all");

  const filteredNannies = sortNannies(nannies, filter);

  if (loading) {
    return <Loader text="Finding your nanny..." />;
  }

  if (error && nannies.length === 0) {
    return <p>{error}</p>;
  }

  return (
    <main className={styles.page}>
      <Header />

      <div className={styles.container}>
        <Filters onFilterChange={setFilter} />

        {filteredNannies.length > 0 ? (
          <>
            <div className={styles.list}>
              {filteredNannies.map((nanny) => (
                <NannyCard key={nanny.id} nanny={nanny} />
              ))}
            </div>

            {hasMore && (
              <button
                className={styles.loadMoreButton}
                type="button"
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load more"}
              </button>
            )}
          </>
        ) : (
          <div className={styles.emptyState}>
            <h2>No nannies found</h2>
            <p>Try changing your filters to see more results.</p>
          </div>
        )}

        {error && <p>{error}</p>}
      </div>
    </main>
  );
};

export default Nannies;
