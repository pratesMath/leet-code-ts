// v1
function twoSum(nums: number[], target: number): number[] {
  for(let i = 0; i < nums.length; i++) {
    for(let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j]
    }
  }
  return []; 
};
console.log(twoSum([2,7,11,15], 9))
console.log(twoSum([3,2,4], 6))
console.log(twoSum([3,3], 6))

// v2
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