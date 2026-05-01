import "./style.css";

import { CurrencyFacade } from "./service/currency/facade";
import { createCurrencyProxy } from "./service/currency/cache";

const requestButton = document.querySelector("#request");
const ProxiedCurrencyApi = createCurrencyProxy(CurrencyFacade);

requestButton?.addEventListener("click", async () => {
	const specificRates = await ProxiedCurrencyApi.getLatestRates(["CAD", "JPY"]);
	console.log("Курсы JPY и CAD:", specificRates);
});
