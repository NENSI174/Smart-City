import { createContext } from "react";

// ✅ export this (IMPORTANT)
export interface AuthType {
  user: any;
  token: string | null;
  login: (data: any) => void;
  logout: () => void;
}

// ✅ correct context
export const AuthContext = createContext<AuthType>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {},
});