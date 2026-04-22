class HashSet {
    constructor() {
        this.loadfactor = 0.75;
        this.capacity = 8;
        this.totalKeys = 0;
        this.buckets = [];
    }

    #hash(key, seed = this.capacity) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % seed;
        }

        return hashCode % seed;
    }

    #rehash() {
        const oldBuckets = this.buckets;
        this.capacity = this.capacity * 2;
        this.buckets = [];
        this.totalKeys = 0;

        oldBuckets.forEach(bucket => {
            bucket.forEach(key => {
                this.add(key);
            });
        });
    }

    add(key) {
        const hashedKey = this.#hash(key);
        const bucket = this.buckets[hashedKey] ??= [];
        const index = bucket.findIndex(item => item === key);
        if (index !== -1) return;
        if ((this.totalKeys + 1) > this.capacity * this.loadfactor) {
            this.#rehash();
            this.add(key);
        } else {
            bucket.push(key);
            this.totalKeys++;
        }
    }

    has(key) {
        const hashedKey = this.#hash(key);
        const bucket = this.buckets[hashedKey];
        if (!bucket) return false;
        return bucket.includes(key);
    }

    remove(key) {
        const hashedKey = this.#hash(key);
        const bucket = this.buckets[hashedKey];
        if (!bucket) return false;

        const index = bucket.findIndex(item => item === key);
        if (index === -1) return false;

        bucket.splice(index, 1);
        this.totalKeys--;
        return true;
    }

    length() { return this.totalKeys; }
    space() { return this.capacity; }

    clear() {
        this.capacity = 8;
        this.totalKeys = 0;
        this.buckets = [];
    }

    keys() { 
        return this.buckets.reduce((acc, curr) => [...acc, ...curr], []);
    }
}

export default HashSet;
