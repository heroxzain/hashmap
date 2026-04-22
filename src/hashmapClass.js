class HashMap {
    constructor() {
        this.loadfactor = 0.75;
        this.capacity = 16;
        this.totalKeys = 0;
        this.buckets = [];
    }

    #hash(key, seed = 16) {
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
        this.buckets = [];
        this.totalKeys = 0;

        oldBuckets.forEach(bucket => {
            bucket.forEach(pair => {
                this.set(pair.key, pair.value);
            });
        });
    }

    set(key, value) {
        const hashedKey = this.#hash(key, this.capacity);
        const bucket = this.buckets[hashedKey] ??= [];
        const index = bucket.findIndex(item => item.key === key);
        if (index === -1) {
            if ((this.totalKeys + 1) > this.capacity * this.loadfactor) {
                this.capacity = this.capacity * 2;
                this.#rehash();
                this.set(key, value);
            } else {
                bucket.push({key, value});
                this.totalKeys++;
            }
        } else {
            bucket[index].value = value;
        }
    }

    get(key) {
        const hashedKey = this.#hash(key, this.capacity);
        const bucket = this.buckets[hashedKey];
        if (!bucket) return null;
        const pair = bucket.find(item => item.key === key);
        return pair?.value ?? null;
    }

    has(key) {
        const hashedKey = this.#hash(key, this.capacity);
        const bucket = this.buckets[hashedKey];
        if (!bucket) return false;
        const pair = bucket.find(item => item?.key === key);
        return !!pair;
    }

    remove(key) {
        const hashedKey = this.#hash(key, this.capacity);
        const bucket = this.buckets[hashedKey];
        if (!bucket) return false;

        const index = bucket.findIndex(item => item.key === key);
        if (index === -1) return false;

        bucket.splice(index, 1);
        this.totalKeys--;
        return true;
    }

    length() { return this.totalKeys; }
    space() { return this.capacity; }

    clear() {
        this.capacity = 16;
        this.totalKeys = 0;
        this.buckets = [];
    }

    #traverse(mapper) {
        const result = [];
        this.buckets.forEach(bucket => {
            bucket.forEach(pair => {
                result.push(mapper(pair));
            });
        });
        return result;
    }

    keys() { return this.#traverse(pair => pair.key); }
    values() { return this.#traverse(pair => pair.value); }
    elements() { return this.#traverse(pair => [pair.key, pair.value]); }
}


export default HashMap;
