class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.tail = null;
        this.head = null;
        this.length = 0;
    }

    append(node) {
        if (!head) {
            this.head = node;
            this.tail = node;
            this.length++;
            return;
        }
        this.tail.next = node;
        this.tail = node;
        this.length++;
    }
    pop() {
        const head = this.head;
        this.head = this.head.next;
        this.length--;
        return head;
    }
    empty() {
        return length == 0;
    }
    get(key) {
        let currentNode = this.head;
        while (currentNode) {
            if (currentNode.key == key) {
                return currentNode.value;
            }
            currentNode = currentNode.next;
        }
    }
    set(key, value) {
        let currentNode = this.head;
        while (currentNode) {
            if (currentNode.key == key) {
                currentNode.value = value;
                return;
            }
            currentNode = currentNode.next;
        }
        return;
    }
    contains(key) {
        let currentNode = this.head;
        while (currentNode) {
            if (currentNode.key == key) {
                return true;
            }
            currentNode = currentNode.next;
        }
        return false;
    }
    remove(key) {
        let currentNode = this.head;
        if (currentNode.key == key) {
            this.head = this.head.next;
            return;
        }
        while (currentNode) {
            if (currentNode.next.key == key) {
                currentNode.next = currentNode.next.next;
                return;
            }
        }
    }
}
