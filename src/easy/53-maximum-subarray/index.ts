function maxSubArray(nums: number[]): number {
  let maxSum = -Infinity;
  const totalElements = nums.length;

  for (let start = 0; start < totalElements; start++) {
    let currentSum = 0;

    for (let end = start; end < totalElements; end++) {
      currentSum += nums[end];

      if (currentSum > maxSum) {
        maxSum = currentSum;
      }
    }
  }

  return maxSum;
}
console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));
console.log(maxSubArray([1]));
console.log(maxSubArray([5,4,-1,7,8]));

function maxSubArrayV2(nums: number[]): number {
	// Initialize the state w/ the 1st array element
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let idx = 1; idx < nums.length; idx++) {
    const currentNumber = nums[idx];
    // Decides between expand the current sub-array or start a new one through currentNumber
		currentSum = Math.max(currentNumber, currentSum + currentNumber);
		// Register the higher global sum found until now
    if (currentSum > maxSum) {
      maxSum = currentSum;
    }
  }

	return maxSum;
}
console.log(maxSubArrayV2([-2,1,-3,4,-1,2,1,-5,4]));
console.log(maxSubArrayV2([1]));
console.log(maxSubArrayV2([5,4,-1,7,8]));
