import { useState } from "react";

interface User {
  email: string;
  plan: "unlimited";
  name: string;
}

interface AuthResponse {
  success: boolean;
  user: User;
  token: string;
  message: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signInWithEmailAndPassword = async (
    email: string,
    password: string,
  ): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Invalid credentials");
      }

      const data: AuthResponse = await response.json();

      // Store token and user info
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userEmail", data.user.email);
      localStorage.setItem("userName", data.user.name);

      setUser(data.user);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Legacy method for email-only (now requires password)
  const signInWithEmail = async (email: string): Promise<void> => {
    // For the two authorized emails, we'll use the fixed password
    const password = "Ayden0428$$";
    return signInWithEmailAndPassword(email, password);
  };

  const signIn = async (provider: string): Promise<void> => {
    // For OAuth providers, redirect to appropriate endpoint
    throw new Error("OAuth not implemented yet");
  };

  const signOut = async (): Promise<void> => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      // Clear local storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      setUser(null);
    }
  };

  const verifyToken = async (): Promise<boolean> => {
    const token = localStorage.getItem("authToken");
    if (!token) return false;

    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        return true;
      }
    } catch (error) {
      console.error("Token verification error:", error);
    }

    // Clear invalid token
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    return false;
  };

  return {
    user,
    isLoading,
    signIn,
    signInWithEmail,
    signInWithEmailAndPassword,
    signOut,
    verifyToken,
  };
}
