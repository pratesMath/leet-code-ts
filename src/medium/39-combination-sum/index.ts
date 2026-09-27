// v1 -> 'classic binary decision backtracking' solution
function combinationSum(
	candidates: number[],
	target: number,
): number[][] {
	const result: number[][] = [];

	function backtrack(
		startIndex: number,
		currentCombination: number[],
		currentSum: number,
	): void {
		// Base Case 1: Target reached successfully
		if (currentSum === target) {
			result.push([...currentCombination]);
			return;
		}
		// Base Case 2: Exceeded target or processed all candidates
		if (currentSum > target || startIndex >= candidates.length) {
			return;
		}
		// Choice 1: Include current candidate (allow reuse by keeping same startIndex)
		currentCombination.push(candidates[startIndex]);
		backtrack(
			startIndex,
			currentCombination,
			currentSum + candidates[startIndex],
		);
		currentCombination.pop(); // Backtrack (undo choice)
		// Choice 2: Skip current candidate and move to the next index
		backtrack(startIndex + 1, currentCombination, currentSum);
	}
	backtrack(0, [], 0);
	return result;
}
console.log(combinationSum([2,3,6,7],7));
console.log(combinationSum([2,3,5],8));
console.log(combinationSum([2],1));

// v2 -> 'sorting + loop backtracking w/ early pruning' solution
function combinationSumV2(
	candidates: number[],
	target: number,
): number[][] {
	const result: number[][] = [];
	// Sort candidates in ascending order to enable early branch pruning
	candidates.sort((a, b) => a - b);

	function backtrack(
		startIndex: number,
		currentCombination: number[],
		remainingTarget: number,
	): void {
		// Base Case: Valid combination found
		if (remainingTarget === 0) {
			result.push([...currentCombination]);
			return;
		}

		for (let i = startIndex; i < candidates.length; i++) {
			const candidate = candidates[i];
			// Early Pruning: Since array is sorted, if candidate > remainingTarget,
			// all following candidates will also exceed remainingTarget.
			if (candidate > remainingTarget) {
				break;
			}
			// Choose candidate
			currentCombination.push(candidate);
			// Explore: Pass 'i' as startIndex to allow candidate reuse
			backtrack(i, currentCombination, remainingTarget - candidate);
			// Backtrack: Undo choice
			currentCombination.pop();
		}
	}
	backtrack(0, [], target);
	return result;
}
console.log(combinationSumV2([2,3,6,7],7));
console.log(combinationSumV2([2,3,5],8));
console.log(combinationSumV2([2],1));
