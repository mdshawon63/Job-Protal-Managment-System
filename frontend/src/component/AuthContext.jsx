import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("jobsphere.user") || "null");
  } catch {
    return null;
  }
}

function roleFromToken(token) {
  try {
    const encodedPayload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(encodedPayload.padEnd(Math.ceil(encodedPayload.length / 4) * 4, "=")));
    return payload.role || "candidate";
  } catch {
    return "candidate";
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  function signIn(tokens, username, role) {
    const signedInUser = { username, role: role || roleFromToken(tokens.access) };
    localStorage.setItem("jobsphere.access", tokens.access);
    if (tokens.refresh) localStorage.setItem("jobsphere.refresh", tokens.refresh);
    localStorage.setItem("jobsphere.user", JSON.stringify(signedInUser));
    setUser(signedInUser);
  }

  function signOut() {
    ["jobsphere.access", "jobsphere.refresh", "jobsphere.user"].forEach((key) => localStorage.removeItem(key));
    setUser(null);
  }

  const value = useMemo(() => ({ user, signIn, signOut }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
