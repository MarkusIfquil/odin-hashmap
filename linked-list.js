export class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
    }
}

export class LinkedList {
    constructor() {
        this.tail = null;
        this.head = null;
        this.length = 0;
    }

    append(node) {
        if (!this.head) {
            this.head = node;
            this.tail = node;
            return;
        }
        this.tail.next = node;
        this.tail = node;
    }
    pop() {
        const head = this.head;
        this.head = this.head.next;
        return head;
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
    set(key, value) {
        let currentNode = this.head;
        while (currentNode) {
            if (currentNode.key == key) {
                currentNode.value = value;
                return;
            }
            currentNode = currentNode.next;
        }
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
    remove(key) {
        let currentNode = this.head;
        if (currentNode.key == key) {
            this.head = currentNode.next;
            return;
        }
        while (currentNode.next) {
            if (currentNode.next.key == key) {
                currentNode.next = currentNode.next.next;
                return;
            }
            currentNode = currentNode.next;
        }
        return;
    }
    empty() {
        return this.length == 0;
    }
    forEach(callback) {
        let currentNode = this.head;
        while (currentNode) {
            callback(currentNode);
            currentNode = currentNode.next;
        }
    }
}
