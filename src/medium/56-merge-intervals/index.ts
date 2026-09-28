// v1 -> brute force + pairwise comparison without sorting
function merge(intervals: number[][]): number[][] {
	if (intervals.length <= 1) return intervals;

	// Clone array to prevent mutating the original input
	let result = intervals.map((interval) => [...interval]);
	let hasMerged = true;

	while (hasMerged) {
		hasMerged = false;
		const nextResult: number[][] = [];
		const usedIndices = new Set<number>();

		for (let i = 0; i < result.length; i++) {
			if (usedIndices.has(i)) {
				continue;
			}

			let currentInterval = [...result[i]];

			for (let j = i + 1; j < result.length; j++) {
				if (usedIndices.has(j)) {
					continue;
				}

				// Two intervals overlap if max(start1, start2) <= min(end1, end2)
				const isOverlapping =
					Math.max(currentInterval[0], result[j][0]) <=
					Math.min(currentInterval[1], result[j][1]);

				if (isOverlapping) {
					// Merge interval j into currentInterval
					currentInterval[0] = Math.min(currentInterval[0], result[j][0]);
					currentInterval[1] = Math.max(currentInterval[1], result[j][1]);
					usedIndices.add(j);
					hasMerged = true;
				}
			}

			nextResult.push(currentInterval);
		}

		result = nextResult;
	}

	return result;
}
console.log(merge([[1,3],[2,6],[8,10],[15,18]]));
console.log(merge([[1,4],[4,5]]));
console.log(merge([[4,7],[1,4]]));

// v2 -> sorting + greedy single pass
function mergeV2(intervals: number[][]): number[][] {
	if (intervals.length <= 1) return intervals;

	// Sort intervals by start time in ascending order: O(n log n)
	intervals.sort((first, second) => first[0] - second[0]);
	const mergedIntervals: number[][] = [intervals[0]];

	for (let index = 1; index < intervals.length; index++) {
		const currentInterval = intervals[index];
		const lastMergedInterval = mergedIntervals[mergedIntervals.length - 1];
		// Overlap condition: current start is less than or equal to last merged end
		if (currentInterval[0] <= lastMergedInterval[1]) {
			// Extend the end time if the current interval ends later
			lastMergedInterval[1] = Math.max(
				lastMergedInterval[1],
				currentInterval[1],
			);
		} else {
			// Disjoint interval: push to result
			mergedIntervals.push(currentInterval);
		}
	}
	return mergedIntervals;
}
console.log(mergeV2([[1,3],[2,6],[8,10],[15,18]]));
console.log(mergeV2([[1,4],[4,5]]));
console.log(mergeV2([[4,7],[1,4]]));
