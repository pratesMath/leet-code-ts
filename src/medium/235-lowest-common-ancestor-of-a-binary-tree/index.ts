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
function lowestCommonAncestor(
	root: TreeNode | null,
	p: TreeNode | null,
	q: TreeNode | null
): TreeNode | null {
	if (root === null) return null;

	if (p!.val < root.val && q!.val < root.val) return lowestCommonAncestor(root.left, p, q);

	if (p!.val > root.val && q!.val > root.val) return lowestCommonAncestor(root.right, p, q);

	return root;
};

console.log(
	lowestCommonAncestor(
		new TreeNode(2, new TreeNode(1)),
		new TreeNode(2),
		new TreeNode(1)
	)
)
console.log(
	lowestCommonAncestor(
		new TreeNode(6,
			new TreeNode(2,
				new TreeNode(0),
				new TreeNode(4,
					new TreeNode(3),
					new TreeNode(5),
				)
			),
			new TreeNode(8,
				new TreeNode(7),
				new TreeNode(9),
			),
		),
		new TreeNode(2),
		new TreeNode(8)
	)
)
console.log(
	lowestCommonAncestor(
		new TreeNode(6,
			new TreeNode(2,
				new TreeNode(0),
				new TreeNode(4,
					new TreeNode(3),
					new TreeNode(5),
				)
			),
			new TreeNode(8,
				new TreeNode(7),
				new TreeNode(9),
			),
		),
		new TreeNode(2),
		new TreeNode(4)
	)
)

// v1 -> iterative solution
function lowestCommonAncestorV2(
	root: TreeNode | null,
	p: TreeNode | null,
	q: TreeNode | null
): TreeNode | null {
	let currentNode = root;

	while (currentNode !== null) {
		if (p!.val > currentNode.val && q!.val > currentNode.val) {
			// if both nodes are on right side of current node
			currentNode = currentNode.right
		} else if (p!.val < currentNode.val && q!.val < currentNode.val) {
			// if both nodes are on left side of current node
			currentNode = currentNode.left
		} else {
			// lowest common ancestor found!
			return currentNode;
		}
	}
	return null;
};

console.log(
	lowestCommonAncestorV2(
		new TreeNode(2, new TreeNode(1)),
		new TreeNode(2),
		new TreeNode(1)
	)
)
console.log(
	lowestCommonAncestorV2(
		new TreeNode(6,
			new TreeNode(2,
				new TreeNode(0),
				new TreeNode(4,
					new TreeNode(3),
					new TreeNode(5),
				)
			),
			new TreeNode(8,
				new TreeNode(7),
				new TreeNode(9),
			),
		),
		new TreeNode(2),
		new TreeNode(8)
	)
)
console.log(
	lowestCommonAncestorV2(
		new TreeNode(6,
			new TreeNode(2,
				new TreeNode(0),
				new TreeNode(4,
					new TreeNode(3),
					new TreeNode(5),
				)
			),
			new TreeNode(8,
				new TreeNode(7),
				new TreeNode(9),
			),
		),
		new TreeNode(2),
		new TreeNode(4)
	)
)
