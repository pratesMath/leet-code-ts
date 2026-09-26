// v1
function floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
	const originalColor = image[sr][sc];

	// If the 'color' is the current color, stops immediately
	if (originalColor === color) return image;

	const totalLines = image.length;
	const totalColumns = image[0].length;

	function navigateAndColorize(line:number, column: number) {
		// validate if it's out of limits OR if the color is different from original
		if (
			line < 0 ||
			line >= totalLines ||
			column < 0 ||
			column >= totalColumns ||
			image[line][column] !== originalColor
		) {
			return;
		}
		// apply the color
		image[line][color] = color;

		// explores recursively all 4 neighbors (up, below, left, right)
		navigateAndColorize(line -1, column);
		navigateAndColorize(line +1, column);
		navigateAndColorize(line, column -1);
		navigateAndColorize(line, column +1);
	}
	navigateAndColorize(sr,sc);
	return image;
};
console.log(
	floodFill(
		[[1,1,1],[1,1,0],[1,0,1]],
		1, 1, 2
	)
)
console.log(
	floodFill(
		[[0,0,0],[0,0,0],[0,0,0]],
		0, 0, 0
	)
)

// v2
function floodFillV2(image: number[][], sr: number, sc: number, color: number): number[][] {
	const originalColor = image[sr][sc];

	// If the 'color' is the current color, stops immediately
	if (originalColor === color) return image;

	const totalLines = image.length;
	const totalColumns = image[0].length;

	const pixelsQueue: [number, number][] = [[sr, sc]];

	image[sr][sc] = color;

	const directions = [
		[-1,0], // up
		[1,0], // below
		[0,-1], // left
		[0,1], // right
	];

	while (pixelsQueue.length > 0) {
		const [currentLine, currentColumn] = pixelsQueue.shift()!;

		for (const [lineDisplacement,columnDisplacement] of directions) {
			const newLine = currentLine + lineDisplacement;
			const newColumn = currentColumn + columnDisplacement;

			if (
				newLine >= 0 &&
				newLine < totalLines &&
				newColumn >= 0 &&
				newColumn < totalColumns &&
				image[newLine][newColumn] === originalColor
			) {
				image[newLine][newColumn] = color;
				pixelsQueue.push([newLine, newColumn])
			}
		}
	}
	return image;
};
console.log(
	floodFillV2(
		[[1,1,1],[1,1,0],[1,0,1]],
		1, 1, 2
	)
)
console.log(
	floodFillV2(
		[[0,0,0],[0,0,0],[0,0,0]],
		0, 0, 0
	)
)
