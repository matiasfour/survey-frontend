import React, { useEffect, useState } from "react";
import { type User } from "../types";
import { fetchUser } from "../api/api";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const [token, setToken] = useState<string | null>(null);
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	const initilizeAuth = async () => {
		const storedToken = localStorage.getItem("token");
		if (storedToken) {
			setToken(storedToken);
			await getProfile(storedToken);
		}

        setLoading(false)
	};

	const getProfile = async (jwt: string) => {
		try {
			const userData = await fetchUser(jwt);
			setUser(userData);
		} catch (error) {
			console.error("Failed to fetch user profile:", error);
		} finally {
			setLoading(false);
		}
	};

	const setAuth = (token: string) => {
		localStorage.setItem("token", token);
		setToken(token);
		getProfile(token);
	};

	useEffect(() => {
		initilizeAuth();
	}, []);

	if (loading) {
		return <div>Loading...</div>;
	}

	return (
		<AuthContext.Provider value={{ token, user, setAuth }}>
			{children}
		</AuthContext.Provider>
	);
};
