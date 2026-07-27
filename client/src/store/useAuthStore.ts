import { create } from "zustand";
import { persist } from "zustand/middleware";

type Role = "admin" | "superadmin";

type AdminData = {
  id: string;
  login: string;
  name: string;
  role: Role;
};

type AuthStore = {
  token: string | null;
  admin: AdminData | null;
  isAuthenticated: boolean;
  setAuth: (token: string, admin: AdminData) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      admin: null,
      isAuthenticated: false,
      setAuth: (token, admin) => set({ token, admin, isAuthenticated: true }),
      logout: () => set({ token: null, admin: null, isAuthenticated: false }),
    }),
    { name: "auth-storage" },
  ),
);

export const authSelectors = {
  token: (state: AuthStore) => state.token,
  admin: (state: AuthStore) => state.admin,
  isAuthenticated: (state: AuthStore) => state.isAuthenticated,
  isAdmin: (state: AuthStore) => state.admin?.role === "admin",
  isSuperAdmin: (state: AuthStore) => state.admin?.role === "superadmin",
  role: (state: AuthStore) => state.admin?.role,
  name: (state: AuthStore) => state.admin?.name,
};
