import HashMap from "./hashmapClass";

describe('test the hashmap without expanding', () => {
    let hashmap;
    beforeEach(() => { hashmap = new HashMap(); });

    test('add a new key value pair', () => {
        hashmap.set("apple", "red");
        expect(hashmap.get("apple")).toBe("red");
        expect(hashmap.length()).toBe(1);
    });

    test('overwrite existing key', () => {
        hashmap.set('Carlos', 'I am the old value.');
        hashmap.set('Carlos', 'I am the new value.');
        expect(hashmap.get('Carlos')).toBe('I am the new value.');
        expect(hashmap.length()).toBe(1);
    });

    test('add two new key value pairs', () => {
        hashmap.set("apple", "red");
        hashmap.set('banana', 'yellow')
        expect(hashmap.get("banana")).toBe("yellow");
        expect(hashmap.length()).toBe(2);
    });

    test('get returns null for missing buckets', () => {
        expect(hashmap.get('x')).toBe(null);
    });

    test('has returns true if it has key', () => {
        hashmap.set("apple", "red");
        expect(hashmap.has('apple')).toBe(true);
    });

    test('has returns false if there is no key', () => {
        hashmap.set("apple", "red");
        expect(hashmap.has('x')).toBe(false);
    });

    test('remove returns false if there is no key', () => {
        hashmap.set("apple", "red");
        expect(hashmap.remove('x')).toBe(false);
    });

    test('remove returns true after removing the key', () => {
        hashmap.set("apple", "red");
        expect(hashmap.remove('apple')).toBe(true);
        expect(hashmap.has('apple')).toBe(false);
    });

    test('length is zero on empty hashmap', () => {
        expect(hashmap.length()).toBe(0);
    });

    test('length is one with one element', () => {
        hashmap.set("apple", "red");
        expect(hashmap.length()).toBe(1);
    });

    test('length is n with n elements', () => {
        hashmap.set("apple", "red");
        hashmap.set('banana', 'yellow')
        expect(hashmap.length()).toBe(2);
    });

    test('clear cleans the hashmap', () => {
        hashmap.set("apple", "red");
        hashmap.set('banana', 'yellow')
        hashmap.clear();
        expect(hashmap.get("apple")).toBe(null);
        expect(hashmap.length()).toBe(0);
        expect(hashmap.has("banana")).toBe(false);
        expect(hashmap.space()).toBe(16);
    });

    describe('traversal on hashmap', () => {
        let hashmap;
        beforeEach(() => { 
            hashmap = new HashMap(); 
            hashmap.set('apple', 'red')
            hashmap.set('banana', 'yellow')
            hashmap.set('carrot', 'orange')
            hashmap.set('dog', 'brown')
            hashmap.set('elephant', 'gray')
            hashmap.set('frog', 'green')
            hashmap.set('grape', 'purple')
            hashmap.set('hat', 'black')
            hashmap.set('ice cream', 'white')
            hashmap.set('jacket', 'blue')
            hashmap.set('kite', 'pink')
            hashmap.set('lion', 'golden')
        });

        test('all the keys', () => {
            expect(hashmap.keys().sort()).toEqual([
                'apple',     'banana',
                'carrot',    'dog',
                'elephant',  'frog',
                'grape',     'hat',
                'ice cream', 'jacket',
                'kite',      'lion',
            ]);
        });

        test('all the values', () => {
            expect(hashmap.values().sort()).toEqual([
                'black',  'blue',
                'brown',  'golden',
                'gray',   'green',
                'orange', 'pink',
                'purple', 'red',
                'white', 'yellow'
            ]);
        });

        test('all the elements', () => {
            expect(hashmap.elements().sort()).toEqual([
                [ 'apple', 'red' ],
                [ 'banana', 'yellow' ],
                [ 'carrot', 'orange' ],
                [ 'dog', 'brown' ],
                [ 'elephant', 'gray' ],
                [ 'frog', 'green' ],
                [ 'grape', 'purple' ],
                [ 'hat', 'black' ],
                [ 'ice cream', 'white' ],
                [ 'jacket', 'blue' ],
                [ 'kite', 'pink' ],
                [ 'lion', 'golden' ],
            ]);
        });
    });
});

describe('A test by the Odin Project', () => {
    let hashmap;
    beforeEach(() => { 
        hashmap = new HashMap();
        hashmap.set('apple', 'red')
        hashmap.set('banana', 'yellow')
        hashmap.set('carrot', 'orange')
        hashmap.set('dog', 'brown')
        hashmap.set('elephant', 'gray')
        hashmap.set('frog', 'green')
        hashmap.set('grape', 'purple')
        hashmap.set('hat', 'black')
        hashmap.set('ice cream', 'white')
        hashmap.set('jacket', 'blue')
        hashmap.set('kite', 'pink')
        hashmap.set('lion', 'golden')
    });

    test('check the length and capacity', () => {
        expect(hashmap.length()).toBe(12);
        expect(hashmap.space()).toBe(16);
    });
    
    test('check the length and capacity again (should be same)', () => {
        hashmap.set('apple', 'blue')
        hashmap.set('hat', 'black')
        hashmap.set('lion', 'white')
        expect(hashmap.length()).toBe(12);
        expect(hashmap.space()).toBe(16);
    });

    test('length should increase and capacity should double', () => {
        hashmap.set('moon', 'silver');
        expect(hashmap.length()).toBe(13);
        expect(hashmap.capacity).toBe(32);
    });

    test('check the length and capacity again (should be same)', () => {
        hashmap.set('moon', 'silver');
        hashmap.set('apple', 'red')
        hashmap.set('hat', 'black')
        hashmap.set('lion', 'golden')
        expect(hashmap.length()).toBe(13);
        expect(hashmap.capacity).toBe(32);
    });

    describe('after expanding the hashmap', () => {
        let hashmap;
        beforeEach(() => { 
            hashmap = new HashMap(); 
            hashmap.set('apple', 'red')
            hashmap.set('banana', 'yellow')
            hashmap.set('carrot', 'orange')
            hashmap.set('dog', 'brown')
            hashmap.set('elephant', 'gray')
            hashmap.set('frog', 'green')
            hashmap.set('grape', 'purple')
            hashmap.set('hat', 'black')
            hashmap.set('ice cream', 'white')
            hashmap.set('jacket', 'blue')
            hashmap.set('kite', 'pink')
            hashmap.set('lion', 'golden')
            hashmap.set('moon', 'silver')
        });

        test('testing get(key)', () => {
            expect(hashmap.get("apple")).toBe("red");
        });
        test('testing remove(key)', () => {
            expect(hashmap.remove("moon")).toBe(true);
            expect(hashmap.has("moon")).toBe(false);
        });
        test('testing has(key)', () => {
            expect(hashmap.has("x")).toBe(false);
            expect(hashmap.has("apple")).toBe(true);
        });
        test('elements()', () => {
            expect(hashmap.elements().sort()).toEqual([
                [ 'apple', 'red' ],
                [ 'banana', 'yellow' ],
                [ 'carrot', 'orange' ],
                [ 'dog', 'brown' ],
                [ 'elephant', 'gray' ],
                [ 'frog', 'green' ],
                [ 'grape', 'purple' ],
                [ 'hat', 'black' ],
                [ 'ice cream', 'white' ],
                [ 'jacket', 'blue' ],
                [ 'kite', 'pink' ],
                [ 'lion', 'golden' ],
                [ 'moon', 'silver' ],
            ]);
        });
        test('clear()', () => {
            hashmap.clear();
            expect(hashmap.get("apple")).toBe(null);
            expect(hashmap.length()).toBe(0);
            expect(hashmap.has("banana")).toBe(false);
            expect(hashmap.space()).toBe(16);
        });
    });
});
