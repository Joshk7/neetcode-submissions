class ListNode {
    key: number;
    val: number;
    next: ListNode;
    prev: ListNode;

    constructor(key: number, val: number) {
        this.key = key;
        this.val = val;
    }
}

class LRUCache {
    private capacity: number;
    private nodes: Map<number, ListNode>;
    private head: ListNode;
    private tail: ListNode;

    /**
     * @param {number} capacity
     */
    constructor(capacity: number) {
        this.capacity = capacity;
        this.nodes = new Map();
        this.head = new ListNode(-1, -1);
        this.tail = new ListNode(-1, -1);
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }

    remove(node: ListNode): void {
        let prev = node.prev;
        let next = node.next;
        prev.next = next;
        next.prev = prev;
    }

    insert(node: ListNode): void {
        let oldHead = this.head.next;
        this.head.next = node;
        oldHead.prev = node;
        node.prev = this.head;
        node.next = oldHead;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        if (!this.nodes.has(key)) {
            return -1;
        }

        let oldNode = this.nodes.get(key);
        this.remove(oldNode);
        this.insert(oldNode);
        return oldNode.val;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        if (this.nodes.has(key)) {
            let oldNode = this.nodes.get(key);
            this.nodes.delete(key);
            this.remove(oldNode);
        }

        let newNode = new ListNode(key, value);
        this.insert(newNode);
        this.nodes.set(key, newNode);

        if (this.nodes.size > this.capacity) {
            let evicted: ListNode = this.tail.prev;
            this.nodes.delete(evicted.key);
            this.remove(evicted);
        }
    }
}
