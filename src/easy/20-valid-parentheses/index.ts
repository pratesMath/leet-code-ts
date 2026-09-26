// v1
function isValid(input: string): boolean {
  if (input.length % 2 !== 0) {
    // odd sizes do not form pairs 
    return false;
  }

  let openingStack: string[] = [];
  const pairsMap: Record<string, string> = {
    ')' : '(',
    ']' : '[',
    '}' : '{',
  }

  for (const character of input) {
    // if the character is a closing brace 
    if (character in pairsMap) {
      const stackTop = openingStack.pop();
      const expectedOpening = pairsMap[character];

      if (stackTop !== expectedOpening) {
        return false;
      } 
    } else {
      // if it's a opening character, add to stack
      openingStack.push(character);
    }
  }
  // Valid only if every pair went closed
  return openingStack.length === 0;
};
console.log(isValid("()"));
console.log(isValid("()[]{}"));
console.log(isValid("(]"));
console.log(isValid("([])"));
console.log(isValid("([)]"));

// v2
function isValidV2(input: string): boolean {
  if (input.length % 2 !== 0) {
    // odd sizes do not form pairs 
    return false;
  }

  let closingExpectedStack: string[] = [];
  const inputSize = input.length;

  for (let idx = 0; idx < inputSize; idx++) {
    const currentCharacter = input[idx];

    switch (currentCharacter) {
      case '(':
        closingExpectedStack.push(')');
        break;
      case '[':
        closingExpectedStack.push(']');
        break;
      case '{':
        closingExpectedStack.push('}');
        break;
      default:
        // if it's a closing, unstack it and compare it with the expected value
        if (closingExpectedStack.pop() !== currentCharacter) {
          return false;
        }
    }
  }

  return closingExpectedStack.length === 0;
};
console.log(isValidV2("()"));
console.log(isValidV2("()[]{}"));
console.log(isValidV2("(]"));
console.log(isValidV2("([])"));
console.log(isValidV2("([)]"));