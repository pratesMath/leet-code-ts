// v1 -> simple solution
function isPalindrome(s: string): boolean {
  // remove non-alphanumeric characters and converts to lowercase
	const cleanText = s.toLowerCase().replace(/[^a-z0-9]/g,'');
	// revert the cleaned text
	const reversedText = cleanText.split('').reverse().join('');
	// return a boolean value comparing if the cleaned string is equals to its reversed
	return cleanText === reversedText;
};
console.log(isPalindrome("A man, a plan, a canal: Panama"));
console.log(isPalindrome("race a car"));
console.log(isPalindrome(" "));

// v2 -> advanced solution (ASCII + 2 pointers without memory allocation)
function isAlphaNumeric(c: string) {
	const asciiCode = c.charCodeAt(0);
	return (
		(asciiCode >= 48 && asciiCode <= 57) || // '0' and '9'
		(asciiCode >= 65 && asciiCode <= 90) ||	// 'A' and 'Z'
		(asciiCode >= 97 && asciiCode <= 122) 	// 'a' and 'z'
	);
}

function isPalindromeV2(s: string): boolean {
  let leftPointer = 0;
	let rightPointer = s.length - 1;

	while (leftPointer < rightPointer) {
		// jump non-alphanumeric characters on the left
		while (leftPointer < rightPointer && !isAlphaNumeric(s[leftPointer])) {
			leftPointer++;
		}
		// jump non-alphanumeric characters on the right
		while (leftPointer < rightPointer && !isAlphaNumeric(s[rightPointer])) {
			rightPointer--;
		}
		// compares the two valid characters converted to lowercase
		if (s[leftPointer].toLowerCase() !== s[rightPointer].toLowerCase()) {
			return false;
		}
		// move both pointers to center
		leftPointer++;
		rightPointer--;
	}
	return true;
};
console.log(isPalindromeV2("A man, a plan, a canal: Panama"));
console.log(isPalindromeV2("race a car"));
console.log(isPalindromeV2(" "));
