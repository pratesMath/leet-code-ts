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

// v1 -> recursive solution
function invertTree(root: TreeNode | null): TreeNode | null {
	if (root === null) return null;

	const originalLeftChild = root.left;

	root.left = invertTree(root.right);
	root.right = invertTree(originalLeftChild);

	return root;
};

/* console.log(
	invertTree( // root [4,2,7,1,3,6,9]
		new TreeNode(4,
			new TreeNode(2, new TreeNode(1),new TreeNode(3)),
			new TreeNode(7, new TreeNode(6),new TreeNode(9)),
		)
	)
) */ // output [4,7,2,9,6,3,1]

// v2 -> iterative solution
function invertTreeV2(root: TreeNode | null): TreeNode | null {
	if (root === null) return null;

	// Queue to process nodes level by level (BFS)
	const treeNodeQueue: TreeNode[] = [root];

	while (treeNodeQueue.length > 0) {
		const currentNode = treeNodeQueue.shift(); // shift() - Removes the first element from an array and returns it

		if (!currentNode) return null; // if statement used to avoid "The left-hand side of an assignment expression"

		// change the pointers from left and right "childs" from "currentNode"
		const leftNodeHelper = currentNode.left;

		currentNode.left = currentNode?.right;
		currentNode.right = leftNodeHelper;

		// now, let's add the "childs" to the queue to be inverted on next steps
		if (currentNode?.left !== null) treeNodeQueue.push(currentNode?.left);

		if (currentNode?.right !== null) treeNodeQueue.push(currentNode?.right);
	}

	return root;
};

console.log(
	invertTreeV2( // root [4,2,7,1,3,6,9]
		new TreeNode(4,
			new TreeNode(2, new TreeNode(1),new TreeNode(3)),
			new TreeNode(7, new TreeNode(6),new TreeNode(9)),
		)
	)
) // output [4,7,2,9,6,3,1]
console.log(
	invertTreeV2( // root [2,1,3]
		new TreeNode(
			2,
			new TreeNode(1),
			new TreeNode(3),
		)
	)
) // output [2,3,1]
console.log(
	invertTreeV2( // root []
		new TreeNode()
	)
) // output []
