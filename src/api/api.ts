const BASE_URL = "http://localhost:3001/api";
const BASE_AUTH_URL = "http://localhost:3001/api/auth";

export const login = async (email: string, password: string) => {
	const response = await fetch(`${BASE_AUTH_URL}/login`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ email, password }),
	});

	if (!response.ok) {
		throw new Error("Login failed");
	}

	return response.json();
};

export const register = async (email: string, password: string) => {
	const response = await fetch(`${BASE_AUTH_URL}/register`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ email, password }),
	});

	if (!response.ok) {
		throw new Error("Registration failed");
	}

	return response.json();
};

export const fetchUser = async (token: string) => {
	const response = await fetch(`${BASE_AUTH_URL}/profile`, {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to fetch user");
	}

	return response.json();
};

export const fetchQuestions = async () => {
	const response = await fetch(`${BASE_URL}/questions`);
	return response.json();
};

export const submitResponses = async (
	data: { questionId: string; answer: string },
	token: string
) => {
	return fetch(`${BASE_URL}/responses`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
		},
		body: JSON.stringify(data),
	});
};

export const fetchUserResponses = async (token: string) => {
	const response = await fetch(`${BASE_URL}/responses`, {
		headers: {
			Authorization: `Bearer ${token}`,
		},
	});

	if (!response.ok) {
		throw new Error("Failed to fetch user responses");
	}

	return response.json();
};
