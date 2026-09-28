
class TreeNode {
	val: number
	left: TreeNode | null
	right: TreeNode | null
	constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
		this.val = (val===undefined ? 0 : val)
		this.left = (left===undefined ? null : left)
		this.right = (right===undefined ? null : right)
	}
}

// v1 -> 'recursive DFS w/ level indexing' solution
function levelOrder(root: TreeNode | null): number[][] {
	const result: number[][] = [];
	// Helper function carrying current level depth
	function traverse(node: TreeNode | null, level: number): void {
		if (node === null) {
			return;
		}

		// Initialize level array if visiting this depth for the first time
		if (result.length === level) {
			result.push([]);
		}

		// Append node value to its corresponding level
		result[level].push(node.val);

		// Recursively process left and right children incrementing depth
		traverse(node.left, level + 1);
		traverse(node.right, level + 1);
	}

	traverse(root, 0);
	return result;
};
console.log(
	levelOrder( // [3,9,20,null,null,15,7]
		new TreeNode(
			3,
			new TreeNode(9),
			new TreeNode(
				20,
				new TreeNode(15),
				new TreeNode(7),
			)
		)
	) // [[3],[9,20],[15,7]]
)
console.log(
	levelOrder( // [1]
		new TreeNode(
			1
		)
	) // [[1]]
)
console.log(
	levelOrder( // []
		new TreeNode()
	) // [[]]
)

// v2 -> 'iterative BFS w/ queue batching' solution
function levelOrderV2(root: TreeNode | null): number[][] {
	// Edge case: return empty array if root is null
	if (root === null) return [];

	const result: number[][] = [];
	const queue: TreeNode[] = [root];

	while (queue.length > 0) {
		// Snapshot the exact number of nodes present in the current level
		const levelSize = queue.length;
		const currentLevelValues: number[] = [];

		// Process all nodes belonging strictly to the current level
		for (let i = 0; i < levelSize; i++) {
			const currentNode = queue.shift()!;
			currentLevelValues.push(currentNode.val);

			// Enqueue left child if present
			if (currentNode.left !== null) queue.push(currentNode.left);

			// Enqueue right child if present
			if (currentNode.right !== null) queue.push(currentNode.right);
		}
		// Add current level array to the final result
		result.push(currentLevelValues);
	}

	return result;
}
console.log(
	levelOrderV2( // [3,9,20,null,null,15,7]
		new TreeNode(
			3,
			new TreeNode(9),
			new TreeNode(
				20,
				new TreeNode(15),
				new TreeNode(7),
			)
		)
	) // [[3],[9,20],[15,7]]
)
console.log(
	levelOrderV2( // [1]
		new TreeNode(
			1
		)
	) // [[1]]
)
console.log(
	levelOrderV2( // []
		new TreeNode()
	) // [[]]
)
