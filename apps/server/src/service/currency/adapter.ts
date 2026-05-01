export const CurrencyAdapter = {
  formatRates: (rawData: any) => {
    if (!rawData || !rawData.rates) return {};
    return Object.entries(rawData.rates).reduce(
      (acc: Record<string, string>, [symbol, value]) => {
        acc[symbol] = parseFloat(value as string).toFixed(2);
        return acc;
      },
      {}
    );
  },

  formatLimits: (limitsData: any) => {
    if (!limitsData || !limitsData.rates) return {};
    return {
      min: limitsData.minDate,
      max: limitsData.maxDate,
    };
  },
};
