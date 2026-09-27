
class ListNode {
	val: number
	next: ListNode | null
	constructor(val?: number, next?: ListNode | null) {
		this.val = (val===undefined ? 0 : val)
		this.next = (next===undefined ? null : next)
	}
}

// v1 -> tracking w/ Set
function hasCycle(head: ListNode | null): boolean {
	// Set to store the nodes (memory addresses) already visited
	const visitedNodes = new Set<ListNode>();
	let currentNode = head;

	while (currentNode !== null) {
		// If the node already was visited, so a cycle was detected
		if (visitedNodes.has(currentNode)) {
			return true;
		}
		// Register the current node and advance to the next one
		visitedNodes.add(currentNode);
		currentNode = currentNode.next;
	}
	// If the loop end, so the finite list has reached to the end
	return false;
};
console.log(hasCycle(
	new ListNode(3, new ListNode(2, new ListNode(0, new ListNode(-4))))
)) // head [3,2,0,-4], pos 1
console.log(hasCycle(
	new ListNode(1, new ListNode(2))
)) // head [1,2], pos 0
console.log(hasCycle(
	new ListNode(1)
)) // head [1], pos -1

// v2 -> Floyd Algorithm (slow and fast pointers)
function hasCycleV2(head: ListNode | null): boolean {
	// quick validation to null lists ou unique element without cycle
	if (head === null || head.next === null) return false;

	let slowPointer: ListNode | null = head;
	let fastPointer: ListNode | null = head;

	// Ensure that the fast pointer and its next node are valid
	while (fastPointer !== null && fastPointer.next !== null) {
		slowPointer = slowPointer!.next; // move 1 step
		fastPointer = fastPointer.next.next; // move 2 step

		// If the both pointers finds itself on the same node, there is a cycle
		if (slowPointer === fastPointer) return true;
	}
	// Reached a null node, therefore there is no cycle
	return false;
};
console.log(hasCycleV2(
	new ListNode(3, new ListNode(2, new ListNode(0, new ListNode(-4))))
)) // head [3,2,0,-4], pos 1
console.log(hasCycleV2(
	new ListNode(1, new ListNode(2))
)) // head [1,2], pos 0
console.log(hasCycleV2(
	new ListNode(1)
)) // head [1], pos -1
