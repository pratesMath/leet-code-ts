// v1 -> brute force w/ deduplication Set
function threeSum(nums: number[]): number[][] {
	// Sort array to ensure elements in triplets are always ordered
	nums.sort((a, b) => a - b);

	const result: number[][] = [];
	const tripletSet = new Set<string>();
	const totalLength = nums.length;

	// Iterate over all possible triplet combinations
	for (let i = 0; i < totalLength - 2; i++) {
		for (let j = i + 1; j < totalLength - 1; j++) {
			for (let k = j + 1; k < totalLength; k++) {
				if (nums[i] + nums[j] + nums[k] === 0) {
					const key = `${nums[i]},${nums[j]},${nums[k]}`;

					// Avoid adding duplicate triplets
					if (!tripletSet.has(key)) {
						tripletSet.add(key);
						result.push([nums[i], nums[j], nums[k]]);
					}
				}
			}
		}
	}

	return result;
}
console.log(threeSum([-1,0,1,2,-1,-4]));
console.log(threeSum([0,1,1]));
console.log(threeSum([0,0,0]))

// v2 -> sort w/ 2 pointers
function threeSumV2(nums: number[]): number[][] {
	const result: number[][] = [];
	// Sort the array in ascending order: O(n log n)
	nums.sort((a, b) => a - b);

	const totalLength = nums.length;

	for (let i = 0; i < totalLength - 2; i++) {
		// Early exit: if the first number is > 0, the sum cannot be 0
		if (nums[i] > 0) {
			break;
		}

		// Skip duplicate values for the first element
		if (i > 0 && nums[i] === nums[i - 1]) {
			continue;
		}

		let left = i + 1;
		let right = totalLength - 1;

		while (left < right) {
			const currentSum = nums[i] + nums[left] + nums[right];

			if (currentSum === 0) {
				result.push([nums[i], nums[left], nums[right]]);

				left++;
				right--;

				// Skip duplicates for the left pointer
				while (left < right && nums[left] === nums[left - 1]) {
					left++;
				}

				// Skip duplicates for the right pointer
				while (left < right && nums[right] === nums[right + 1]) {
					right--;
				}
			} else if (currentSum < 0) {
				// Sum is too small, move left pointer to increase value
				left++;
			} else {
				// Sum is too large, move right pointer to decrease value
				right--;
			}
		}
	}

	return result;
}
