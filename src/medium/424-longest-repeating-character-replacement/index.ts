// v1 -> 'explicity sliding window w/ map' solution
function characterReplacement(s: string, k: number): number {
	const charCounts = new Map<string, number>();
	let maxLength = 0;
	let left = 0;

	for (let right = 0; right < s.length; right++) {
		const currentChar = s[right];
		charCounts.set(currentChar, (charCounts.get(currentChar) || 0) + 1);
		// Find the frequency of the most frequent character in the current window
		let maxFrequency = 0;
		for (const count of charCounts.values()) {
			maxFrequency = Math.max(maxFrequency, count);
		}
		// Shrink window from the left if substitutions required exceed k
		while (right - left + 1 - maxFrequency > k) {
			const leftChar = s[left];
			charCounts.set(leftChar, charCounts.get(leftChar)! - 1);
			left++;
			// Recalculate maxFrequency after window shrinkage
			maxFrequency = 0;
			for (const count of charCounts.values()) {
				maxFrequency = Math.max(maxFrequency, count);
			}
		}
		// Record the maximum valid window size
		maxLength = Math.max(maxLength, right - left + 1);
	}

	return maxLength;
}
// v2 -> 'non-shrinking window trick w/ array' solution
function characterReplacementV2(s: string, k: number): number {
  // Fixed size array of 26 integers for uppercase English characters 'A'-'Z'
  const counts = new Int32Array(26);
  let left = 0;
  let maxFrequency = 0;

  for (let right = 0; right < s.length; right++) {
    // Offset relative to ASCII code of 'A' (65)
    const charCode = s.charCodeAt(right) - 65;
    counts[charCode]++;
    // Track the historical maximum frequency seen in any valid window
    maxFrequency = Math.max(maxFrequency, counts[charCode]);
    // Current window size is (right - left + 1)
    // If substitutions exceed k, shift left pointer by 1 to maintain max window size
    if ((right - left + 1) - maxFrequency > k) {
      const leftCharCode = s.charCodeAt(left) - 65;
      counts[leftCharCode]--;
      left++;
    }
  }
  // The maximum valid window size reached throughout the entire string
  return s.length - left;
}
