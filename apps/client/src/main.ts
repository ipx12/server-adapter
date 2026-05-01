import "./style.css";

import { CurrencyFacade } from "./service/currency/facade";

const requestButton = document.querySelector("#request");

requestButton?.addEventListener("click", async () => {
	const specificRates = await CurrencyFacade.getLatestRates(["CAD", "JPY"]);
	console.log("Курсы JPY и CAD:", specificRates);
});
