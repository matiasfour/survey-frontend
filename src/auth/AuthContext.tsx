import { createContext } from "react";
import type { User } from "../types";

export interface AuthContextType {
	token: string | null;
	user: User | null;
	setAuth: (token: string) => void;
}

export const AuthContext = createContext<AuthContextType>({
	token: null,
	user: null,
	setAuth: () => {},
});
