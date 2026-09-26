// v0 -> easy to implement w/ findIndex (never use this on Leet Code)
// but findIndex performs a linear scan with O(n) time complexity, violating the O(log n)
function search(nums: number[], target: number): number {
	const idx = nums.findIndex(n => n === target);

	if (!idx) return -1;

	return idx;
};
console.log(search([-1,0,3,5,9,12],9));
console.log(search([-1,0,3,5,9,12],2));

// v1 -> recursive solution
function searchV1(
  nums: number[],
  target: number,
  startPointer = 0,
  endPointer = nums.length - 1
): number {
  if (startPointer > endPointer)  return -1;
  const middleIndex = Math.floor((startPointer + endPointer) / 2);

  if (nums[middleIndex] === target) return middleIndex;
	// searches on right half
  if (nums[middleIndex] < target) return searchV1(nums, target, middleIndex + 1, endPointer);
	// searches on left half
  return searchV1(nums, target, startPointer, middleIndex - 1);
}

// v2 -> iterative solution
function searchV2(nums: number[], target: number): number {
	let startPointer = 0;
	let endPointer = nums.length -1;

	while (startPointer <= endPointer) {
		// calculate the middle of index (using 'bitwise')
		const middleIndex = (startPointer + endPointer) >> 1;
		const currentValue = nums[middleIndex];

		if (currentValue === target) return middleIndex;

		if (currentValue < target) {
			startPointer = middleIndex + 1; // searches on right half
		} else {
			endPointer = middleIndex - 1; // searches on left half
		}
	}

	return -1; // target not found
};
console.log(searchV2([-1,0,3,5,9,12],9));
console.log(searchV2([-1,0,3,5,9,12],2));
