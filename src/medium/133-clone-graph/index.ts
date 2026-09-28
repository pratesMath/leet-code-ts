class _Node {
	val: number
	neighbors: _Node[]

	constructor(val?: number, neighbors?: _Node[]) {
		this.val = (val===undefined ? 0 : val)
		this.neighbors = (neighbors===undefined ? [] : neighbors)
	}
}

function cloneGraph(node: _Node | null): _Node | null {
	if (node === null) {
		return null;
	}

	// Map to store mapping between original nodes and cloned nodes: Map<OriginalNode, ClonedNode>
	const visitedMap = new Map<_Node, _Node>();

	function dfs(currentNode: _Node): _Node {
		// If current node has already been cloned, return its existing reference
		if (visitedMap.has(currentNode)) {
			return visitedMap.get(currentNode)!;
		}

		// Instanciate clone for the current node and register in map
		const clonedNode = new _Node(currentNode.val);
		visitedMap.set(currentNode, clonedNode);

		// Recursively clone and attach all neighbors
		for (const neighbor of currentNode.neighbors) {
			clonedNode.neighbors.push(dfs(neighbor));
		}

		return clonedNode;
	}

	return dfs(node);
}

function cloneGraphV2(node: _Node | null): _Node | null {
	if (node === null) return null;

	// Map to hold original node -> cloned node references
	const visitedMap = new Map<_Node, _Node>();
	// Queue for Breadth-First Search traversal
	const queue: _Node[] = [node];
	// Clone root node initially and insert into map
	visitedMap.set(node, new _Node(node.val));

	while (queue.length > 0) {
		const currentNode = queue.shift()!;
		const currentClone = visitedMap.get(currentNode)!;

		for (const neighbor of currentNode.neighbors) {
			// If neighbor hasn't been cloned yet
			if (!visitedMap.has(neighbor)) {
				// Create clone and store in visited map
				visitedMap.set(neighbor, new _Node(neighbor.val));
				// Push original neighbor to queue for processing its connections
				queue.push(neighbor);
			}
			// Connect cloned neighbor reference to current cloned node
			currentClone.neighbors.push(visitedMap.get(neighbor)!);
		}
	}
	// return cloned node
	return visitedMap.get(node)!;
}
