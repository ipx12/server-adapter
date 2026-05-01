export const CurrencyAdapter = {
	formatRates: (rawData) => {
		if (!rawData || !rawData.rates) return {};
		return Object.entries(rawData.rates).reduce((acc, [symbol, value]) => {
			acc[symbol] = parseFloat(value).toFixed(2);
			return acc;
		}, {});
	},

	formatLimits: (limitsData) => {
		if (!limitsData || !limitsData.rates) return {};
		return {
			min: limitsData.minDate,
			max: limitsData.maxDate,
		};
	},
};
