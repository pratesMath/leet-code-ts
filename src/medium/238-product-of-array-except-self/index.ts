// v1 -> 'auxiliar prefix & suffix array' solution
function productExceptSelf(nums: number[]): number[] {
	const length = nums.length;
	const prefixProducts: number[] = new Array(length);
	const suffixProducts: number[] = new Array(length);
	const result: number[] = new Array(length);

	// Step 1: Calculate prefix products (product of all elements to the left of i)
	prefixProducts[0] = 1;
	for (let i = 1; i < length; i++) {
		prefixProducts[i] = prefixProducts[i - 1] * nums[i - 1];
	}

	// Step 2: Calculate suffix products (product of all elements to the right of i)
	suffixProducts[length - 1] = 1;
	for (let i = length - 2; i >= 0; i--) {
		suffixProducts[i] = suffixProducts[i + 1] * nums[i + 1];
	}

	// Step 3: Multiply prefix and suffix products for each element
	for (let i = 0; i < length; i++) {
		result[i] = prefixProducts[i] * suffixProducts[i];
	}

	return result;
}
console.log(productExceptSelf([1,2,3,4]));
console.log(productExceptSelf([-1,1,0,-3,3]));

// v2 -> 'O(1) auxiliary space' solution
function productExceptSelfV2(nums: number[]): number[] {
	const length = nums.length;
	const result: number[] = new Array(length);
	// Step 1: Store prefix products directly inside the result array
	result[0] = 1;
	for (let i = 1; i < length; i++) {
		result[i] = result[i - 1] * nums[i - 1];
	}
	// Step 2: Traverse backwards and multiply by the running suffix product
	let runningSuffixProduct = 1;
	for (let i = length - 1; i >= 0; i--) {
		result[i] *= runningSuffixProduct;
		runningSuffixProduct *= nums[i];
	}

	return result;
}
console.log(productExceptSelfV2([1,2,3,4]));
console.log(productExceptSelfV2([-1,1,0,-3,3]));
