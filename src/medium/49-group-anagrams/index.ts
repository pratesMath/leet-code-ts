// v1 -> 'string sorting as Map key' solution
function groupAnagrams(strs: string[]): string[][] {
	const anagramMap = new Map<string, string[]>();

	for (const str of strs) {
		// Sort characters alphabetically to create a canonical key
		const sortedKey = str.split("").sort().join("");
		// Initialize list if key does not exist
		if (!anagramMap.has(sortedKey)) {
			anagramMap.set(sortedKey, []);
		}
		// Append original string to its anagram group
		anagramMap.get(sortedKey)!.push(str);
	}
	// Convert map values iterator to 2D array
	return Array.from(anagramMap.values());
}
console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
console.log(groupAnagrams([""]));
console.log(groupAnagrams(["a"]));

// v2 -> 'string sorting as Map key' solution
function groupAnagramsV2(strs: string[]): string[][] {
	const anagramMap = new Map<string, string[]>();

	for (const str of strs) {
		// Fixed-size frequency array for 26 lowercase English letters ('a' - 'z')
		const count = new Array(26).fill(0);

		for (let i = 0; i < str.length; i++) {
			// Index offset relative to ASCII code of 'a' (97)
			count[str.charCodeAt(i) - 97]++;
		}
		// Build a unique string key from frequency array (e.g., "#1#0#0...#2")
		const frequencyKey = count.join("#");
		// Initialize list if key does not exist
		if (!anagramMap.has(frequencyKey)) {
			anagramMap.set(frequencyKey, []);
		}
		// Append original string to its anagram group
		anagramMap.get(frequencyKey)!.push(str);
	}
	return Array.from(anagramMap.values());
}
console.log(groupAnagramsV2(["eat","tea","tan","ate","nat","bat"]));
console.log(groupAnagramsV2([""]));
console.log(groupAnagramsV2(["a"]));
