import { createContext, useContext, useEffect, useState } from "react";
import { request, getSession, saveSession, clearSession } from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Restore the signed-in user after a page refresh
  const [user, setUser] = useState(() => getSession()?.user || null);

  // api.js fires this when the server rejects our token (expired/invalid)
  useEffect(() => {
    const onExpired = () => {
      clearSession();
      setUser(null);
    };
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);

  async function signin(email, password) {
    const data = await request("/auth/signin", {
      method: "POST",
      body: { email, password },
    });
    saveSession({ token: data.token, user: data.user });
    setUser(data.user);
    return data.user;
  }

  async function signup(name, email, password) {
    await request("/auth/signup", {
      method: "POST",
      body: { name, email, password },
    });
    return signin(email, password); // sign in straight away after signing up
  }

  async function signout() {
    try {
      await request("/auth/signout");
    } catch {
      /* even if the server call fails, sign out locally */
    }
    clearSession();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === "admin", signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
