import {
  ref,
  get,
  query,
  orderByKey,
  limitToFirst,
  startAfter,
} from "firebase/database";

import { database } from "./firebase";
import type { Nanny } from "../types";

export const getNanniesPage = async (lastId?: string): Promise<Nanny[]> => {
  const nanniesRef = ref(database);

  const nanniesQuery = lastId
    ? query(nanniesRef, orderByKey(), startAfter(lastId), limitToFirst(3))
    : query(nanniesRef, orderByKey(), limitToFirst(3));

  const snapshot = await get(nanniesQuery);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.entries(snapshot.val())
    .filter(([id]) => /^\d+$/.test(id))
    .map(([id, nanny]) => ({
      ...(nanny as Omit<Nanny, "id">),
      id,
    }));
};
export const getAllNannies = async (): Promise<Nanny[]> => {
  const nanniesRef = ref(database);
  const snapshot = await get(nanniesRef);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.entries(snapshot.val())
    .filter(([id]) => /^\d+$/.test(id))
    .map(([id, nanny]) => ({
      ...(nanny as Omit<Nanny, "id">),
      id,
    }));
};
