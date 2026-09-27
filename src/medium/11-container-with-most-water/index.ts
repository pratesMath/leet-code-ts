// v1 -> brute force
function maxArea(height: number[]): number {
	let maxWater = 0;
	const n = height.length;

	for (let left = 0; left < n - 1; left++) {
		for (let right = left + 1; right < n; right++) {
			const currentWidth = right - left;
			const currentHeight = Math.min(height[left], height[right]);
			const currentArea = currentWidth * currentHeight;

			maxWater = Math.max(maxWater, currentArea);
		}
	}

	return maxWater;
}
console.log(maxArea([1,8,6,2,5,4,8,3,7]));
console.log(maxArea([1,1]));

// v2 -> two pointers
function maxAreaV2(height: number[]): number {
	let maxWater = 0;
	let left = 0;
	let right = height.length - 1;

	while (left < right) {
		const currentWidth = right - left;
		const currentHeight = Math.min(height[left], height[right]);
		const currentArea = currentWidth * currentHeight;

		maxWater = Math.max(maxWater, currentArea);

		// Always move the pointer with the smaller height
		if (height[left] < height[right]) {
			left++;
		} else {
			right--;
		}
	}

	return maxWater;
}
console.log(maxAreaV2([1,8,6,2,5,4,8,3,7]));
console.log(maxAreaV2([1,1]));
