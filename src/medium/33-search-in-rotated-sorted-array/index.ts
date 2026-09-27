// v1 -> brute force
function search(nums: number[], target: number): number {
	// Iterate through all elements in the array
	for (let i = 0; i < nums.length; i++) {
		// Return index if target matches current element
		if (nums[i] === target) {
			return i;
		}
	}
	// Target does not exist in the array
	return -1;
}
console.log(search([4,5,6,7,0,1,2],0));
console.log(search([4,5,6,7,0,1,2],3));
console.log(search([1],0));

// v2 -> modified binary search
function searchV2(nums: number[], target: number): number {
	let left = 0;
	let right = nums.length - 1;

	while (left <= right) {
		// Calculate mid pointer avoiding overflow
		const mid = Math.floor((left + right) / 2);

		// Target found
		if (nums[mid] === target) return mid;

		// Determine which side is sorted
		if (nums[left] <= nums[mid]) {
			// Left side is sorted
			if (nums[left] <= target && target < nums[mid]) {
				// Target is within the left sorted range
				right = mid - 1;
			} else {
				// Target is in the right range
				left = mid + 1;
			}
		} else {
			// Right side is sorted
			if (nums[mid] < target && target <= nums[right]) {
				// Target is within the right sorted range
				left = mid + 1;
			} else {
				// Target is in the left range
				right = mid - 1;
			}
		}
	}
	// Target was not found
	return -1;
}
console.log(search([4,5,6,7,0,1,2],0));
console.log(search([4,5,6,7,0,1,2],3));
console.log(search([1],0));
