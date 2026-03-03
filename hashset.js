import { Node, LinkedList } from "./linked-list.js";
export class HashSet {
    constructor() {
        this.buckets = [];
        this.load = 0.75;
        this.capacity = 16;
        this.size = 0;
    }
    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * (hashCode + key.charCodeAt(i));
            hashCode = hashCode % this.capacity;
        }
        return hashCode;
    }
    insert(key) {
        const hashedKey = this.hash(key);
        let bucket = this.buckets[hashedKey];
        if (!bucket) {
            bucket = new LinkedList();
        }
        if (bucket.contains(key)) {
            bucket.set(key, 0);
        } else {
            bucket.append(new Node(key, 0));
            this.size++;
            if (this.size / this.capacity >= this.load) {
                this.capacity = this.capacity * 2;
            }
        }
        this.buckets[hashedKey] = bucket;
    }
    has(key) {
        const hashedKey = this.hash(key);
        const bucket = this.buckets[hashedKey];
        return bucket.contains(key);
    }
    remove(key) {
        const hashedKey = this.hash(key);
        const bucket = this.buckets[hashedKey];
        bucket.remove(key);
        if (bucket.empty()) {
            this.size--;
        }
    }
    length() {
        return this.size;
    }
    clear() {
        this.buckets = [];
        this.size = 0;
        this.capacity = 16;
    }
}
