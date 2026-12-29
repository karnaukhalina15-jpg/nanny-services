import { useState } from "react";
import styles from "./Filters.module.css";

export type FilterOption =
  | "A to Z"
  | "Z to A"
  | "Less than 10$"
  | "Greater than 10$"
  | "Popular"
  | "Not popular"
  | "Show all";

interface FiltersProps {
  onFilterChange: (option: FilterOption) => void;
}

const options: FilterOption[] = [
  "A to Z",
  "Z to A",
  "Less than 10$",
  "Greater than 10$",
  "Popular",
  "Not popular",
  "Show all",
];

const Filters = ({ onFilterChange }: FiltersProps) => {
  const [selected, setSelected] = useState<FilterOption>("Show all");
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: FilterOption) => {
    setSelected(option);
    setIsOpen(false);
    onFilterChange(option);
  };

  return (
    <div className={styles.filters}>
      <label className={styles.label}>Filters</label>

      <button
        type="button"
        className={styles.select}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selected}</span>
        <span className={styles.arrow}>⌄</span>
      </button>

      {isOpen && (
        <ul className={styles.dropdown}>
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                className={`${styles.option} ${
                  selected === option ? styles.active : ""
                }`}
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Filters;
