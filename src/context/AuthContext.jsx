// import React, { createContext, useContext, useState } from "react";

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState({
//     fullName: "Alex Johnson",
//     email: "alex@example.com",
//     mobile: "9876543210",
//   });

//   const login = () => setIsAuthenticated(true);
//   const logout = () => setIsAuthenticated(false);
//   const updateProfile = (updatedData) =>
//     setUser((prev) => ({ ...prev, ...updatedData }));

//   return (
//     <AuthContext.Provider
//       value={{ isAuthenticated, user, login, logout, updateProfile }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

/**
 *
 *
 *
 *
 *
 *
 *
 *
 */

import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Load users database from localStorage or fallback to empty array
  const [usersDb, setUsersDb] = useState(() => {
    const savedUsers = localStorage.getItem("app_users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  // Current logged in user (null when logged out)
  const [user, setUser] = useState(() => {
    const savedCurrent = localStorage.getItem("current_user");
    return savedCurrent ? JSON.parse(savedCurrent) : null;
  });

  const isAuthenticated = !!user;

  // Sync users list to localStorage
  useEffect(() => {
    localStorage.setItem("app_users", JSON.stringify(usersDb));
  }, [usersDb]);

  // Sync current user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("current_user");
    }
  }, [user]);

  // Signup: Register new user
  const signup = ({ fullName, email, password, mobile }) => {
    const existing = usersDb.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
    if (existing) {
      return {
        success: false,
        message: "Email already registered. Please log in.",
      };
    }

    const newUser = {
      fullName,
      email: email.toLowerCase(),
      password,
      mobile: mobile || "",
    };

    setUsersDb((prev) => [...prev, newUser]);
    setUser(newUser);
    return { success: true };
  };

  // Login: Validate email & password
  const login = ({ email, password }) => {
    const existing = usersDb.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password,
    );

    if (!existing) {
      return { success: false, message: "Invalid email or password." };
    }

    setUser(existing);
    return { success: true };
  };

  // Logout
  const logout = () => {
    setUser(null);
  };

  // Update profile for current user
  const updateProfile = (updatedFields) => {
    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);

    // Update in users database as well
    setUsersDb((prev) =>
      prev.map((u) => (u.email === user.email ? updatedUser : u)),
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        signup,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
