// v1 -> sort alphabetically solution
function isAnagram(s: string, t: string): boolean {
	// different sizes neve form an anagram
	if (s.length !== t.length) return false;

	// convert in array w/ split, "sort" alphabetically and "join" again in a string
	const sText = s.split('').sort().join();
	const tText = t.split('').sort().join();

	return sText === tText;
};
console.log(isAnagram("anagram", "nagaram"))
console.log(isAnagram("rat", "car"))

// v2 -> frequency count w/ fixed counting table
function isAnagramV2(s: string, t: string): boolean {
	// different sizes neve form an anagram
	if (s.length !== t.length) return false;

	// fixed counting table for 26 alphabet letters
	const charactersCount = new Int32Array(26);
	const codeBaseA = 'a'.charCodeAt(0);
	const textSize = s.length;

	for (let idx = 0; idx < textSize; idx++) {
		// Increment the counter for 1st string letter
		const originalPosition = s.charCodeAt(idx) - codeBaseA;
		charactersCount[originalPosition]++;

		// Decrement the counter for 2nd string letter
		const comparedPosition = t.charCodeAt(idx) - codeBaseA;
		charactersCount[comparedPosition]--;
	}

	// If some counter is different from zero, so frequency count does not match
	for (let idx = 0; idx < 26; idx++) {
		if (charactersCount[idx] !== 0) {
			return false;
		}
	}

	return true;
};
console.log(isAnagramV2("anagram", "nagaram"))
console.log(isAnagramV2("rat", "car"))
