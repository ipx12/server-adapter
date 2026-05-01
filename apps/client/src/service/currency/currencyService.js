const BASE_URL = "http://localhost:3000/api/currency";

const handleResponse = async (response) => {
	if (!response.ok) {
		let errorMessage = `HTTP Error: ${response.status} ${response.statusText}`;
		try {
			const errorData = await response.json();
			if (errorData && errorData.message) {
				errorMessage = errorData.message;
			}
		} catch (e) {}
		throw new Error(errorMessage);
	}

	return response.json();
};

export const makeRequest = async (
	endpoint,
	method = "GET",
	queryParams = {},
	body = null,
) => {
	const url = new URL(`${BASE_URL}${endpoint}`);
	console.log(url.toString());

	Object.entries(queryParams).forEach(([key, value]) => {
		if (value !== undefined && value !== null) {
			url.searchParams.append(key, value);
		}
	});

	const options = {
		method,
		headers: {
			Accept: "application/json",
		},
	};

	if (body) {
		options.headers["Content-Type"] = "application/json";
		options.body = JSON.stringify(body);
	}

	try {
		const response = await fetch(url.toString(), options);
		return await handleResponse(response);
	} catch (error) {
		console.error(`API Error ${method} ${endpoint} : ${error.message}`);
		throw error;
	}
};
