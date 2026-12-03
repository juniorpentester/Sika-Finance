import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

// 1. Create the Context
export const AuthContext = createContext();

// 2. Create the Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Holds the logged-in user's data
  const [isloading, setIsLoading] = useState(true); // Prevents UI flashing before we know if they are logged in

  // 3. Check for an active session when the app loads
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // We make a request to the backend to get the current user's profile based on their cookie.
        // NOTE: You need to create this route on your backend! (see note below)
        const response = await api.get("/auth/me");
        setUser(response.data);
      } catch (error) {
        // If there is no cookie or it's expired, the backend returns 401.
        // We don't log this as an error because it's normal for a first-time visitor.
        setUser(null);
      } finally {
        setIsLoading(false); // We're done checking
      }
    };

    checkAuth();
  }, []);

  // 4. Login Function
  const login = (userData) => {
    setUser(userData); // Updates the global state
  };

  // 5. Logout Function
  const logout = async () => {
    try {
      await api.post("/auth/logout"); // Tells backend to clear the cookie
      setUser(null); // Clears the React state
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isloading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
