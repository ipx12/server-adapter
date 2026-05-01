import { Router, type Request, type Response } from "express";
import { CurrencyAdapter } from "../service/currency/adapter";
import { createCurrencyProxy } from "../service/currency/cache";

const router = Router();

const ApiService = {
  getApiData: async (url: string, options: RequestInit) => {
    const response = await fetch(url, options);
    return { status: response.status, data: await response.json() };
  }
};

const ProxiedApi = createCurrencyProxy(ApiService);


const TARGET_API_BASE = "https://api.currencyfreaks.com/v2.0";

router.all(/.*/, async (req: Request, res: Response): Promise<void> => {
  try {
    const API_KEY = process.env.CURRENCY_API_KEY;

    if (!API_KEY) {
      res.status(500).json({ error: "API key not found" });
      return;
    }
    const endpoint = req.path;

    const targetURL = new URL(`${TARGET_API_BASE}${endpoint}`);

    targetURL.searchParams.append("apikey", API_KEY);

    for (const [key, value] of Object.entries(req.query)) {
      if (typeof value === "string") {
        targetURL.searchParams.append(key, value);
      } else if (Array.isArray(value)) {
        targetURL.searchParams.append(key, value.join(","));
      }
    }

    const fetchOptions: RequestInit = {
      method: req.method,
      headers: {
        Accept: "application/json",
        ...(req.headers["content-type"] ? {
          "Content-Type": req.headers["content-type"],
        } : {}),
      },
      ...(req.method !== "GET" && req.method !== "HEAD" && req.body
        ? { body: JSON.stringify(req.body) }
        : {}),
    };

    let status;
    let data;

    if (req.method.toUpperCase() === "GET") {
      const result = await ProxiedApi.getApiData(targetURL.toString(), fetchOptions);
      status = result.status;
      data = result.data;
    } else {
      const response = await fetch(targetURL.toString(), fetchOptions);
      status = response.status;
      data = await response.json();
    }

    let formattedData = data;
    if (endpoint.includes("/rates/latest")) {
      formattedData = CurrencyAdapter.formatRates(data);
    } else if (endpoint.includes("/historical-data-limits")) {
      formattedData = CurrencyAdapter.formatLimits(data);
    }

    res.status(status).json(formattedData);
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
      res
        .status(500)
        .json({ error: "Internal gateway error", message: error.message });
    }
  }
});

export const CurrencyRoutes = router;
