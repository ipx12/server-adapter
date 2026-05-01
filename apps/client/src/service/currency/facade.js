import { makeRequest } from "./currencyService";

export const CurrencyFacade = {
	getLatestRates: async (symbols = ["GBP", "EUR", "USD"]) => {
		return await makeRequest("/rates/latest", "GET", {
			symbols: symbols.join(","),
		});
	},
	getHistoricalLimits: async () => {
		return await makeRequest("/historical-data-limits", "GET");
	},
};
