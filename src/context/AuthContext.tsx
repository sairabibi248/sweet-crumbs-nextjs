"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { createStore } from "@/lib/createStore";
import { useIsMounted } from "@/hooks/useIsMounted";


type AuthContextType = {
  user: string | null;
  isLoading: boolean;
  login: (email: string) => void;
  logout: () => void;
};

type AuthProviderProps = {
  children: ReactNode;
};

const AuthContext = createContext<AuthContextType | null>(null);

const authStore = createStore();

const getUserSnapshot = (): string | null => localStorage.getItem("user");

const getServerUserSnapshot = (): string | null => null;

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const user = useSyncExternalStore(authStore.subscribe, getUserSnapshot, getServerUserSnapshot);

  const isMounted = useIsMounted();
  const isLoading = !isMounted;

  const login = (email: string) => {
    localStorage.setItem("user", email);
    document.cookie = `user=${email}; path=/; max-age=604800`;
    authStore.notify();
  };

  const logout = () => {
    localStorage.removeItem("user");
    document.cookie = "user=; path=/; max-age=0";
    authStore.notify();
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};