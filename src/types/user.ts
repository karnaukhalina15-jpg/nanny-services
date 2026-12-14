export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  favorites: string[];
}
