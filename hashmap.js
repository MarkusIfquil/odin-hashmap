class HashMap {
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
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }
    set(key, value) {
        const hashedKey = hash(key);
        let bucket = buckets[hashedKey];
        if (bucket.contains(key)) {
            bucket.set(key, value);
        } else {
            bucket.append(Node(key, value));
            this.size++;
            if (this.size / this.capacity >= this.load) {
                this.capacity = this.capacity * 2;
            }
        }
    }
    get(key) {
        const hashedKey = hash(key);
        const bucket = buckets[hashedKey];
        return bucket.get(key);
    }
    has(key) {
        const hashedKey = hash(key);
        const bucket = buckets[hashedKey];
        return bucket.contains(key);
    }
    remove(key) {
        const hashedKey = hash(key);
        const bucket = buckets[hashedKey];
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
    }
    keys() {
        keys = [];
        this.buckets.forEach((bucket) => {
            bucket.forEach((node) => {
                keys.push(node.key);
            });
        });
    }
    values() {
        values = [];
        this.buckets.forEach((bucket) => {
            bucket.forEach((node) => {
                values.push(node.value);
            });
        });
    }
    entries() {
        entries = [];

        this.buckets.forEach((bucket) => {
            bucket.forEach((node) => {
                entries.push((node.key, node.value));
            });
        });
    }
}
