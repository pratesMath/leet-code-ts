// v1 -> sliding window w/ Set
function lengthOfLongestSubstring(s: string): number {
	const charSet = new Set<string>();
	let maxLength = 0;
	let left = 0;

	for (let right = 0; right < s.length; right++) {
		const currentChar = s[right];

		// Shrink the window until the duplicate character is removed
		while (charSet.has(currentChar)) {
			charSet.delete(s[left]);
			left++;
		}

		// Expand the window with the new unique character
		charSet.add(currentChar);

		// Calculate maximum length: (right - left + 1)
		maxLength = Math.max(maxLength, right - left + 1);
	}

	return maxLength;
}
console.log(lengthOfLongestSubstring("abcabcbb"));
console.log(lengthOfLongestSubstring("bbbbb"));
console.log(lengthOfLongestSubstring("pwwkew"));

// v2 -> sliding window w/ Map + direct index jump
function lengthOfLongestSubstringV2(s: string): number {
	const lastSeenMap = new Map<string, number>();
	let maxLength = 0;
	let left = 0;

	for (let right = 0; right < s.length; right++) {
		const currentChar = s[right];

		// If character was seen, jump 'left' past its previous index
		if (lastSeenMap.has(currentChar)) {
			left = Math.max(left, lastSeenMap.get(currentChar)! + 1);
		}

		// Store or update the character's last seen index
		lastSeenMap.set(currentChar, right);

		// Track the maximum window size
		maxLength = Math.max(maxLength, right - left + 1);
	}

	return maxLength;
}
console.log(lengthOfLongestSubstringV2("abcabcbb"));
console.log(lengthOfLongestSubstringV2("bbbbb"));
console.log(lengthOfLongestSubstringV2("pwwkew"));
