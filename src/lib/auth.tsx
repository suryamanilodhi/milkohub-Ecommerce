"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

export type AuthRole = "CUSTOMER" | "VENDOR" | "ADMIN";

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: AuthRole;
  createdAt?: string;
  farmName?: string;
  vendorProfile?: {
    id?: number;
    farmName?: string;
    city?: string;
    phone?: string;
    verified?: boolean;
  } | null;
};

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (session: { token: string; user: AuthUser }) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const tokenKey = "lactora-token";
const userKey = "lactora-user";
const emptySnapshot = JSON.stringify({ token: null, user: null });

function readStoredUser(rawUser?: string | null) {
  if (typeof window === "undefined") return null;

  try {
    const value = rawUser ?? window.localStorage.getItem(userKey);
    return value ? (JSON.parse(value) as AuthUser) : null;
  } catch {
    window.localStorage.removeItem(userKey);
    return null;
  }
}

function readStoredToken() {
  if (typeof window === "undefined") return null;

  return window.localStorage.getItem(tokenKey);
}

function getAuthSnapshot() {
  if (typeof window === "undefined") return emptySnapshot;

  return JSON.stringify({
    token: readStoredToken(),
    user: window.localStorage.getItem(userKey),
  });
}

function subscribeToAuthChanges(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("lactora-auth-change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("lactora-auth-change", onStoreChange);
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeToAuthChanges,
    getAuthSnapshot,
    () => emptySnapshot
  );

  const { token, user } = useMemo(() => {
    const parsed = JSON.parse(snapshot) as { token: string | null; user: string | null };

    return {
      token: parsed.token,
      user: readStoredUser(parsed.user),
    };
  }, [snapshot]);

  const login = useCallback((session: { token: string; user: AuthUser }) => {
    window.localStorage.setItem(tokenKey, session.token);
    window.localStorage.setItem(userKey, JSON.stringify(session.user));
    window.dispatchEvent(new Event("lactora-auth-change"));
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(tokenKey);
    window.localStorage.removeItem(userKey);
    window.dispatchEvent(new Event("lactora-auth-change"));
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      login,
      logout,
    }),
    [login, logout, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
