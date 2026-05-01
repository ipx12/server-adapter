import { makeRequest } from "./currencyService";
import { CurrencyAdapter } from "./adapter";

export const CurrencyFacade = {
	getLatestRates: async (symbols = ["GBP", "EUR", "USD"]) => {
		const rawData = await makeRequest("/rates/latest", "GET", {
			symbols: symbols.join(","),
		});

		return CurrencyAdapter.formatRates(rawData);
	},
	getHistoricalLimits: async () => {
		const rawData = await makeRequest("/historical-data-limits", "GET");
		return CurrencyAdapter.formatLimits(rawData);
	},
};
