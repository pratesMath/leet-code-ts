// v1
class LRUCache {
  private capacity: number;
  private cache: Map<number, number>;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<number, number>();
  }

  get(key: number): number {
    if (!this.cache.has(key)) return -1;
    // Retrieve value and re-insert key to refresh its LRU status (moves key to the back)
    const value = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key: number, value: number): void {
    // If key exists, delete it first so re-insertion updates ordering
    if (this.cache.has(key)) this.cache.delete(key);

    // Insert key as the most recently used
    this.cache.set(key, value);

    // Evict the least recently used item (the first key in insertion order iterator)
    if (this.cache.size > this.capacity) {
      const leastRecentlyUsedKey = this.cache.keys().next().value;

			if (leastRecentlyUsedKey !== undefined) this.cache.delete(leastRecentlyUsedKey);
    }
  }
}
/**
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */

// Node representation for Doubly Linked List
class DLLNode {
  key: number;
  value: number;
  prev: DLLNode | null = null;
  next: DLLNode | null = null;

  constructor(key: number = 0, value: number = 0) {
    this.key = key;
    this.value = value;
  }
}

class LRUCacheV2 {
  private capacity: number;
  private cacheMap: Map<number, DLLNode>;
  private head: DLLNode;
  private tail: DLLNode;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cacheMap = new Map<number, DLLNode>();
    // Initialize dummy head and tail nodes
    this.head = new DLLNode();
    this.tail = new DLLNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  // Remove node from its current position in the doubly linked list
  private removeNode(node: DLLNode): void {
    const previousNode = node.prev!;
    const nextNode = node.next!;

    previousNode.next = nextNode;
    nextNode.prev = previousNode;
  }
  // Add node right after dummy head (marks as Most Recently Used)
  private addNodeToHead(node: DLLNode): void {
    node.prev = this.head;
    node.next = this.head.next;

    this.head.next!.prev = node;
    this.head.next = node;
  }
  // Helper to move an existing node to head
  private moveToHead(node: DLLNode): void {
    this.removeNode(node);
    this.addNodeToHead(node);
  }
  // Remove and return the least recently used node (before dummy tail)
  private popTail(): DLLNode {
    const lruNode = this.tail.prev!;
    this.removeNode(lruNode);
    return lruNode;
  }
  get(key: number): number {
    const node = this.cacheMap.get(key);

    if (!node) return -1;
    // Refresh node usage position
    this.moveToHead(node);
    return node.value;
  }
  put(key: number, value: number): void {
    const existingNode = this.cacheMap.get(key);

    if (existingNode) {
      // Key exists: update value and promote to head
      existingNode.value = value;
      this.moveToHead(existingNode);
    } else {
      // Key is new: create node and insert at head
      const newNode = new DLLNode(key, value);
      this.cacheMap.set(key, newNode);
      this.addNodeToHead(newNode);
      // Check capacity overflow
      if (this.cacheMap.size > this.capacity) {
        const evictedNode = this.popTail();
        this.cacheMap.delete(evictedNode.key);
      }
    }
  }
}
