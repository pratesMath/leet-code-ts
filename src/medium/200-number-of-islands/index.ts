// v1 -> 'recursive DFS with in-place mutation' solution
function numIslands(grid: string[][]): number {
	if (!grid || grid.length === 0 || grid[0].length === 0) {
		return 0;
	}

	const rows = grid.length;
	const cols = grid[0].length;
	let islandCount = 0;

	function dfs(r: number, c: number): void {
		// Base case: return if out of bounds or cell is water ('0')
		if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === "0") {
			return;
		}

		// Sink land cell to mark as visited
		grid[r][c] = "0";

		// Recursively explore all 4 adjacent directions
		dfs(r - 1, c); // Up
		dfs(r + 1, c); // Down
		dfs(r, c - 1); // Left
		dfs(r, c + 1); // Right
	}

	// Iterate over every cell in the 2D grid
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (grid[r][c] === "1") {
				islandCount++;
				dfs(r, c); // Sink connected land cells
			}
		}
	}

	return islandCount;
}
console.log(numIslands([["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]));
console.log(numIslands([["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]));

// v2 -> 'recursive DFS with in-place mutation' solution
function numIslandsV2(grid: string[][]): number {
	if (!grid || grid.length === 0 || grid[0].length === 0) return 0;

	const rows = grid.length;
	const cols = grid[0].length;
	let islandCount = 0;

	// Direction vectors for moving Up, Down, Left, Right
	const directions = [
		[-1, 0],
		[1, 0],
		[0, -1],
		[0, 1],
	];

	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (grid[r][c] === "1") {
				islandCount++;

				// Mark cell as water immediately before enqueuing
				grid[r][c] = "0";
				const queue: [number, number][] = [[r, c]];

				while (queue.length > 0) {
					const [currRow, currCol] = queue.shift()!;

					for (const [dr, dc] of directions) {
						const newRow = currRow + dr;
						const newCol = currCol + dc;
						// Validate boundaries and check if neighbor is land
						if (
							newRow >= 0 &&
							newRow < rows &&
							newCol >= 0 &&
							newCol < cols &&
							grid[newRow][newCol] === "1"
						) {
							// Sink land at enqueue time to prevent duplicate queue entries
							grid[newRow][newCol] = "0";
							queue.push([newRow, newCol]);
						}
					}
				}
			}
		}
	}

	return islandCount;
}
console.log(numIslandsV2([["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]));
console.log(numIslandsV2([["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]));
