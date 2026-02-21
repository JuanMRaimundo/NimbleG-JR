export const API_URL = import.meta.env.VITE_API_URL;

export const apiFetch = async <ReturnType>(
	endpoint: string,
	method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" = "GET",
	body?: unknown,
	options?: Omit<RequestInit, "method" | "body">,
): Promise<ReturnType> => {
	try {
		const response = await fetch(`${API_URL}${endpoint}`, {
			method,
			body: body ? JSON.stringify(body) : undefined,
			...options,
			headers: {
				"Content-Type": "application/json",
				...options?.headers,
			},
		});
		if (!response.ok) {
			const errorDetails = await response.text();
			console.error("Error:", errorDetails);
			throw new Error(`Error HTTP: ${response.status}`);
		}

		const data = await response.json();
		return data as ReturnType;
	} catch (error) {
		console.error(`[apiFetch] Error inesperado en ${endpoint}:`, error);
		throw error;
	}
};
