// v1 -> 'recursive DFS w/ 3-state coloring' solution
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
	// Build adjacency list: prerequisite -> dependent courses
	const adjList: number[][] = Array.from({ length: numCourses }, () => []);

	for (const [course, prereq] of prerequisites) {
		adjList[prereq].push(course);
	}
	// State array: 0 = UNVISITED, 1 = VISITING (in current stack), 2 = VISITED (safe)
	const state: number[] = new Array(numCourses).fill(0);

	function hasCycle(course: number): boolean {
		// Found a node currently being visited in the active path -> Cycle detected
		if (state[course] === 1) return true;

		// Node was already fully processed and verified safe
		if (state[course] === 2) return false;

		// Mark current node as VISITING
		state[course] = 1;

		// Explore adjacent dependent courses
		for (const neighbor of adjList[course]) {
			if (hasCycle(neighbor)) return true;
		}

		// Mark current node as fully VISITED (safe)
		state[course] = 2;
		return false;
	}

	// Check all graph components
	for (let i = 0; i < numCourses; i++) {
		if (hasCycle(i)) return false;
	}

	return true;
}
console.log(canFinish(2,[[1],[0]]));
console.log(canFinish(2,[[1,0],[0,1]]));

// v2 -> 'recursive BFS w/ kahn's algorithm' solution
function canFinishV2(numCourses: number, prerequisites: number[][]): boolean {
	const adjList: number[][] = Array.from({ length: numCourses }, () => []);
	const inDegree: number[] = new Array(numCourses).fill(0);

	// Build graph adjacency list and count in-degrees
	for (const [course, prereq] of prerequisites) {
		adjList[prereq].push(course);
		inDegree[course]++;
	}

	// Enqueue all courses with 0 incoming prerequisites
	const queue: number[] = [];
	for (let i = 0; i < numCourses; i++) {
		if (inDegree[i] === 0) queue.push(i);
	}

	let completedCoursesCount = 0;
	// Process courses level by level
	while (queue.length > 0) {
		const currentCourse = queue.shift()!;
		completedCoursesCount++;

		for (const dependentCourse of adjList[currentCourse]) {
			// Decrement remaining prerequisites for the dependent course
			inDegree[dependentCourse]--;

			// If all prerequisites are satisfied, enqueue the course
			if (inDegree[dependentCourse] === 0) queue.push(dependentCourse);
		}
	}
	// If completed count matches total courses, no cycle was present
	return completedCoursesCount === numCourses;
}
console.log(canFinishV2(2,[[1],[0]]));
console.log(canFinishV2(2,[[1,0],[0,1]]));
