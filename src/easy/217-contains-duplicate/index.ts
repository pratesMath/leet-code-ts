// v1
function containsDuplicate(nums: number[]): boolean {
	if (nums.length <= 1) return false;

	nums.sort((a,b) => a - b);

	for (let idx = 0; idx < nums.length - 1; idx++) {
		if (nums[idx] === nums[idx +1]) return true;
	}

	return false;
};
console.log(containsDuplicate([1,2,3,1]));
console.log(containsDuplicate([1,2,3,4]));
console.log(containsDuplicate([1,1,1,3,3,4,3,2,4,2]));

// v2 - Hash Set solution
function containsDuplicateV2(nums: number[]): boolean {
	const viewedElements = new Set<number>();

	for (let idx = 0; idx < nums.length; idx++) {
		const currentNumber = nums[idx];

		// If the number already is on Set, duplicate was found
		if (viewedElements.has(currentNumber)) {
			return true;
		}
		// register the number for next iteration
		viewedElements.add(currentNumber);
	}

	return false;
};
console.log(containsDuplicateV2([1,2,3,1]));
console.log(containsDuplicateV2([1,2,3,4]));
console.log(containsDuplicateV2([1,1,1,3,3,4,3,2,4,2]));
