// v1 -> brute force solution (avoid this on Leet Code challenges)
function maxProfit(prices: number[]): number {
	let maxProfit = 0;
	const totalDays = prices.length;

	// iterate for each day as a potential purchase day
	for (let purchaseDay = 0; purchaseDay < totalDays - 1; purchaseDay++) {
		// iterate for every following day as a potential sale day
		for (let saleDay = purchaseDay + 1; saleDay < totalDays; saleDay++) {
			const currentProfit = prices[saleDay] - prices[purchaseDay];

			if (currentProfit > maxProfit) {
				maxProfit = currentProfit;
			}
		}
	}
	return maxProfit;
}
console.log(maxProfit([7,1,5,3,6,4]));
console.log(maxProfit([7,6,4,3,1]));

// v12 -> slide window
function maxProfitV2(prices: number[]): number {
	let purchaseMinimumPrice = Infinity;
	let maxProfit = 0;

	for (let idx = 0; idx < prices.length; idx++) {
		const currentPrice = prices[idx];

		if (currentPrice < purchaseMinimumPrice) {
			purchaseMinimumPrice = currentPrice
		} else {
			const profitIfSoldToday = currentPrice - purchaseMinimumPrice;

			if (profitIfSoldToday > maxProfit) {
				maxProfit = profitIfSoldToday;
			}
		}
	}

	return maxProfit;
}
console.log(maxProfitV2([7,1,5,3,6,4]));
console.log(maxProfitV2([7,6,4,3,1]));
