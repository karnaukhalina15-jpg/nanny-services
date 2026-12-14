import { ref, get } from "firebase/database";

import { database } from "./firebase";
import type { Nanny } from "../types";

export const getNannies = async (): Promise<Nanny[]> => {
  const nanniesRef = ref(database);
  const snapshot = await get(nanniesRef);

  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    ...(nanny as Omit<Nanny, "id">),
    id,
  }));
};
