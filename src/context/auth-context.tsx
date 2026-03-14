"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { apiFetch } from "@/lib/api";
import type { AuthResponse, LoginRequest, RegisterRequest } from "@/types/auth";

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (data: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    // Lazy initialization - only runs once on mount
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem("token");
      return {
        token,
        isAuthenticated: !!token,
        isLoading: false,
      };
    }
    return {
      token: null,
      isAuthenticated: false,
      isLoading: true,
    };
  });

  const login = useCallback(async (data: LoginRequest) => {
    const { token } = await apiFetch<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
    localStorage.setItem("token", token);
    setState({ token, isAuthenticated: true, isLoading: false });
  }, []);

  const register = useCallback(async (data: RegisterRequest) => {
    const { token } = await apiFetch<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    localStorage.setItem("token", token);
    setState({ token, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setState({ token: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
