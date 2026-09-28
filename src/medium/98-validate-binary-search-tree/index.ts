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

// v1 -> 'in-order transversal array' solution
function isValidBST(root: TreeNode | null): boolean {
	const values: number[] = [];

	// Helper function to perform in-order traversal (Left -> Node -> Right)
	function inOrder(node: TreeNode | null): void {
		if (node === null) return;

		inOrder(node.left);
		values.push(node.val);
		inOrder(node.right);
	}

	inOrder(root);

	// Validate that the extracted array is strictly increasing
	for (let i = 0; i < values.length - 1; i++) {
		if (values[i] >= values[i + 1]) {
			return false; // Violation found (duplicate or out of order)
		}
	}

	return true;
}
console.log(
	isValidBST( // [2,1,3]
		new TreeNode(
			2,
			new TreeNode(1),
			new TreeNode(3),
		)
	)
)
console.log(
	isValidBST( // [5,1,4,null,null,3,6]
		new TreeNode(
			5,
			new TreeNode(
				1,
				new TreeNode(),
				new TreeNode(),
			),
			new TreeNode(
				4,
				new TreeNode(3),
				new TreeNode(6)
			),
		)
	)
)

// v2 -> 'recursive range validation DFS' solution
function isValidBSTV2(root: TreeNode | null): boolean {
	// Helper function carrying upper and lower valid bounds
	function validate(
		node: TreeNode | null,
		minBoundary: number | null,
		maxBoundary: number | null,
	): boolean {
		// Base case: empty tree or leaf child reaches null
		if (node === null) return true;

		// Check lower bound constraint
		if (minBoundary !== null && node.val <= minBoundary) return false;

		// Check upper bound constraint
		if (maxBoundary !== null && node.val >= maxBoundary) return false;

		// Recurse left (update max boundary) and right (update min boundary)
		return (
			validate(node.left, minBoundary, node.val) &&
			validate(node.right, node.val, maxBoundary)
		);
	}

	return validate(root, null, null);
}
console.log(
	isValidBSTV2( // [2,1,3]
		new TreeNode(
			2,
			new TreeNode(1),
			new TreeNode(3),
		)
	)
)
console.log(
	isValidBSTV2( // [5,1,4,null,null,3,6]
		new TreeNode(
			5,
			new TreeNode(
				1,
				new TreeNode(),
				new TreeNode(),
			),
			new TreeNode(
				4,
				new TreeNode(3),
				new TreeNode(6)
			),
		)
	)
)
