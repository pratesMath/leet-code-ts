function twoSumV2(nums: number[], target: number): number[] {
  const numMap = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const currentNum = nums[i];
    const complement = target - currentNum;

    if (numMap.has(complement)) return [numMap.get(complement)!, i];

    numMap.set(currentNum, i);
  }
  return [];
};

console.log(twoSumV2([2,7,11,15], 9))
console.log(twoSumV2([3,2,4], 6))
console.log(twoSumV2([3,3], 6))