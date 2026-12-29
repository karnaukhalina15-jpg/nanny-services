import type { Nanny } from "../types";

export const sortNannies = (nannies: Nanny[], filter: string): Nanny[] => {
  const result = [...nannies];

  switch (filter) {
    case "A to Z":
      return result.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));

    case "Z to A":
      return result.sort((a, b) => (b.name ?? "").localeCompare(a.name ?? ""));

    case "Less than 10$":
      return result.filter((nanny) => nanny.price_per_hour < 10);

    case "Greater than 10$":
      return result.filter((nanny) => nanny.price_per_hour > 10);

    case "Popular":
      return result.sort((a, b) => b.rating - a.rating);

    case "Not popular":
      return result.sort((a, b) => a.rating - b.rating);

    case "Show all":
    default:
      return result;
  }
};
