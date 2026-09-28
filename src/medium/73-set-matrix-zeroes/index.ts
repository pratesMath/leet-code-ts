// v1 -> 'using auxiliar Set' solution
function setZeroes(matrix: number[][]): void {
	const rows = matrix.length;
	const cols = matrix[0].length;

	const zeroRows = new Set<number>();
	const zeroCols = new Set<number>();
	// Step 1: Scan matrix and record row/column indices containing zeroes
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (matrix[r][c] === 0) {
				zeroRows.add(r);
				zeroCols.add(c);
			}
		}
	}
	// Step 2: Update cells if their row or column is marked in Sets
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (zeroRows.has(r) || zeroCols.has(c)) {
				matrix[r][c] = 0;
			}
		}
	}
}
console.log(setZeroes([[1,1,1],[1,0,1],[1,1,1]]));
console.log(setZeroes([[0,1,2,0],[3,4,5,2],[1,3,1,5]]));

// v2 -> 'in-place state markers O(1) space' solution
function setZeroesV2(matrix: number[][]): void {
	const rows = matrix.length;
	const cols = matrix[0].length;

	let firstRowHasZero = false;
	let firstColHasZero = false;
	// Step 1: Check if the first column contains any zero
	for (let r = 0; r < rows; r++) {
		if (matrix[r][0] === 0) {
			firstColHasZero = true;
			break;
		}
	}
	// Step 2: Check if the first row contains any zero
	for (let c = 0; c < cols; c++) {
		if (matrix[0][c] === 0) {
			firstRowHasZero = true;
			break;
		}
	}
	// Step 3: Use first row and first column as state markers for the rest of the matrix
	for (let r = 1; r < rows; r++) {
		for (let c = 1; c < cols; c++) {
			if (matrix[r][c] === 0) {
				matrix[r][0] = 0;
				matrix[0][c] = 0;
			}
		}
	}
	// Step 4: Zero out cells based on markers in the first row and column
	for (let r = 1; r < rows; r++) {
		for (let c = 1; c < cols; c++) {
			if (matrix[r][0] === 0 || matrix[0][c] === 0) {
				matrix[r][c] = 0;
			}
		}
	}
	// Step 5: Zero out the first column if originally contained zero
	if (firstColHasZero) {
		for (let r = 0; r < rows; r++) {
			matrix[r][0] = 0;
		}
	}
	// Step 6: Zero out the first row if originally contained zero
	if (firstRowHasZero) {
		for (let c = 0; c < cols; c++) {
			matrix[0][c] = 0;
		}
	}
}
console.log(setZeroesV2([[1,1,1],[1,0,1],[1,1,1]]));
console.log(setZeroesV2([[0,1,2,0],[3,4,5,2],[1,3,1,5]]));
