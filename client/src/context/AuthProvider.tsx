import { useState } from "react";
import { AuthContext } from "./AuthContext";

const TOKEN_NAME = "token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);

  /**
   * Update theme and save it in local storage
   */
  const set = async (token: string) => {
    console.log("setting token:", token);
    setToken(token);
    try {
      const day = 24 * 60 * 60 * 1000;
      await cookieStore.set({
        name: TOKEN_NAME,
        value: token,
        expires: Date.now() + day,
      });
    } catch (error) {
      console.log(`Error setting token: ${error}`);
    }
  };

  const value = {
    token,
    setToken: set,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
