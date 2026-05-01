export const createCurrencyProxy = <T extends Record<string, any>>(targetFacade: T): T => {
	const cache = new Map<string, { data: any; timestamp: number }>();
	const CACHE_TTL = 5 * 60 * 1000; // 5 минут в миллисекундах

	return new Proxy(targetFacade, {
		get(target, prop: string) {
			const originalMethod = target[prop];

			// Мы кешируем только GET-методы
			if (typeof originalMethod === "function" && prop.startsWith("get")) {
				return async (...args: any[]) => {
					// Создаем уникальный ключ для кеша на основе метода и аргументов
					const cacheKey = `${prop}:${JSON.stringify(args)}`;
					const cachedEntry = cache.get(cacheKey);

					if (cachedEntry && Date.now() - cachedEntry.timestamp < CACHE_TTL) {
						console.log(`[Proxy] Возврат из кеша для: ${cacheKey}`);
						return cachedEntry.data;
					}

					// Если в кеше нет или данные устарели — делаем реальный запрос
					const result = await originalMethod.apply(target, args);

					cache.set(cacheKey, {
						data: result,
						timestamp: Date.now(),
					});

					return result;
				};
			}

			return originalMethod;
		},
	});
};
