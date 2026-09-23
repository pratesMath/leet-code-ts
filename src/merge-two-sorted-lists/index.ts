class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val?: number, next?: ListNode | null) {
    this.val = (val===undefined ? 0 : val);
    this.next = (next===undefined ? null : next);
  }
}

// v1 -> recursive solution
function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  // Edge case: if one of the lists is null, returns the other list directly
  if (list1 === null) return list2;
  if (list2 === null) return list1;

  // Compare the current values and adjust the pointers recursively
  if (list1.val < list2.val) {
    list1.next = mergeTwoLists(list1.next, list2);
    return list1;
  } else {
    list2.next = mergeTwoLists(list1, list2.next);
    return list2;
  }
};
console.log(
  mergeTwoLists(
    new ListNode(1, new ListNode(2, new ListNode(4))),
    new ListNode(1, new ListNode(3, new ListNode(4)))
  )
);
console.log(mergeTwoLists(new ListNode(), new ListNode()));
console.log(mergeTwoLists(new ListNode(), new ListNode(0)));

// v2 -> iterative solution
function mergeTwoListsV2(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  // "fictitious node" (dummy node) to anchor the start of merged list
  const dummyNode = new ListNode(0);
  let currentPointer = dummyNode;

  // transverses both lists as long as there "node" in both
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      currentPointer.next = list1
      list1 = list1.next;
    } else {
      currentPointer.next = list2
      list2 = list2.next;
    }
    currentPointer = currentPointer.next;
  }
  // connect directly the remainder of the list that does not yet have elements
  currentPointer.next = list1 !== null ? list1 : list2;
  // the first real "node" is the node immediately following the "fictitious node"
  return dummyNode.next;
};

console.log(
  mergeTwoListsV2(
    new ListNode(1, new ListNode(2, new ListNode(4))),
    new ListNode(1, new ListNode(3, new ListNode(4)))
  )
);
console.log(mergeTwoListsV2(new ListNode(), new ListNode()));
console.log(mergeTwoListsV2(new ListNode(), new ListNode(0)));