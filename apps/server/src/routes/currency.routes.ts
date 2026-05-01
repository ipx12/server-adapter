import { Router, type Request, type Response } from "express";

const router = Router();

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

    const response = await fetch(targetURL.toString(), fetchOptions);
    const data = await response.json();

    res.status(response.status).json(data);
    console.log(res.status(response.status).json(data));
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
