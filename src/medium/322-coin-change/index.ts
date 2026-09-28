// v1 -> 'top-down recursion w/ memoization' solution
function coinChange(coins: number[], amount: number): number {
	const memo = new Map<number, number>();

	function dfs(remainingAmount: number): number {
		// Base cases
		if (remainingAmount === 0) return 0;
		if (remainingAmount < 0) return -1;
		if (memo.has(remainingAmount)) return memo.get(remainingAmount)!;

		let minCoins = Infinity;

		// Try every coin denomination
		for (const coin of coins) {
			const result = dfs(remainingAmount - coin);
			// If a valid combination was found, update the minimum count
			if (result !== -1) {
				minCoins = Math.min(minCoins, 1 + result);
			}
		}
		// Store the computed result in memo map
		const finalResult = minCoins === Infinity ? -1 : minCoins;
		memo.set(remainingAmount, finalResult);

		return finalResult;
	}

	return dfs(amount);
}
console.log(coinChange([1,2,5],11));
console.log(coinChange([2],3));
console.log(coinChange([1],0));

// v2 -> 'bottom-up tabulation' solution
function coinChangeV2(coins: number[], amount: number): number {
  if (amount === 0) return 0;

  // Initialize DP array filled with a sentinel value greater than any possible answer
  const dp: number[] = new Array(amount + 1).fill(amount + 1);
  // Base case: 0 coins needed to make amount 0
  dp[0] = 0;
  // Compute minimum coins needed for all sub-amounts from 1 to amount
  for (let currentAmount = 1; currentAmount <= amount; currentAmount++) {
    for (const coin of coins) {
      if (currentAmount - coin >= 0) {
        dp[currentAmount] = Math.min(dp[currentAmount], 1 + dp[currentAmount - coin]);
      }
    }
  }
  // If amount cannot be formed, return -1 as specified
	const result = dp[amount] > amount
		? -1
		: dp[amount];
  return result;
}
