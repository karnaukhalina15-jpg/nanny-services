import { ref, get, set, remove } from "firebase/database";

import { database } from "./firebase";

export const getFavorites = async (userId: string): Promise<string[]> => {
  const favoritesRef = ref(database, `users/${userId}/favorites`);
  const snapshot = await get(favoritesRef);

  if (!snapshot.exists()) {
    return [];
  }

  return Object.keys(snapshot.val());
};

export const addFavorite = async (
  userId: string,
  nannyId: string,
): Promise<void> => {
  const favoriteRef = ref(database, `users/${userId}/favorites/${nannyId}`);

  await set(favoriteRef, true);
};

export const removeFavorite = async (
  userId: string,
  nannyId: string,
): Promise<void> => {
  const favoriteRef = ref(database, `users/${userId}/favorites/${nannyId}`);

  await remove(favoriteRef);
};
