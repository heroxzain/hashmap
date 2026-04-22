import HashSet from "./hashsetClass";

describe('test the hashset without expanding', () => {
    let hashset;
    beforeEach(() => { hashset = new HashSet(); });

    test('add a new key', () => {
        hashset.add("apple");
        expect(hashset.has("apple")).toBe(true);
        expect(hashset.length()).toBe(1);
    });

    test('add two new keys', () => {
        hashset.add("apple");
        hashset.add('banana');
        expect(hashset.has("banana")).toBe(true);
        expect(hashset.length()).toBe(2);
    });

    test('getting a key not in the hashset', () => {
        hashset.add("apple");
        expect(hashset.has("x")).toBe(false);
        expect(hashset.length()).toBe(1);
    });

    test('trying to find a key in empty hashset', () => {
        expect(hashset.has("apple")).toBe(false);
        expect(hashset.length()).toBe(0);
    });

    test('successfully removing a key', () => {
        hashset.add("apple");
        expect(hashset.remove('apple')).toBe(true);
        expect(hashset.has('apple')).toBe(false);
        expect(hashset.length()).toBe(0);
    });

    test('removing a key not in the hashset', () => {
        hashset.add("apple");
        expect(hashset.remove('x')).toBe(false);
    });

    test('removing a key in empty hashset', () => {
        expect(hashset.remove('x')).toBe(false);
    });

    test('length is zero on empty hashset', () => {
        expect(hashset.length()).toBe(0);
    });

    test('length is one with one element', () => {
        hashset.add("apple");
        expect(hashset.length()).toBe(1);
    });

    test('length is n with n elements', () => {
        hashset.add("apple");
        hashset.add('banana');
        expect(hashset.length()).toBe(2);
    });

    test('clear cleans the hashset', () => {
        hashset.add("apple");
        hashset.add('banana');
        hashset.clear();
        expect(hashset.has("apple")).toBe(false);
        expect(hashset.length()).toBe(0);
        expect(hashset.has("banana")).toBe(false);
        expect(hashset.space()).toBe(8);
    });

    test('traversal on hashset on all the keys', () => {
        hashset.add('apple')
        hashset.add('banana')
        hashset.add('carrot')
        hashset.add('dog')
        hashset.add('elephant')
        hashset.add('frog')
        expect(hashset.keys().sort()).toEqual([
            'apple',     'banana',
            'carrot',    'dog',
            'elephant',  'frog',
        ]);
    });
});

describe('A test by the Odin Project', () => {
    let hashset;
    beforeEach(() => { 
        hashset = new HashSet();
        hashset.add('apple')
        hashset.add('banana')
        hashset.add('carrot')
        hashset.add('dog')
        hashset.add('elephant')
        hashset.add('frog')
    });

    test('check the length and capacity', () => {
        expect(hashset.length()).toBe(6);
        expect(hashset.space()).toBe(8);
    });
    
    test('length should increase and capacity should double', () => {
        hashset.add('moon');
        expect(hashset.length()).toBe(7);
        expect(hashset.capacity).toBe(16);
    });

    describe('after expanding the hashset', () => {
        let hashset;
        beforeEach(() => { 
            hashset = new HashSet(); 
            hashset.add('apple')
            hashset.add('banana')
            hashset.add('carrot')
            hashset.add('dog')
            hashset.add('elephant')
            hashset.add('frog')
            hashset.add('grape')
            hashset.add('hat')
            hashset.add('ice cream')
            hashset.add('jacket')
            hashset.add('kite')
            hashset.add('lion')
        });

        test('testing has(key)', () => {
            expect(hashset.has("apple")).toBe(true);
            expect(hashset.has("x")).toBe(false);
            expect(hashset.remove("x")).toBe(false);
        });
        test('testing remove(key)', () => {
            expect(hashset.remove("lion")).toBe(true);
            expect(hashset.has("lion")).toBe(false);
        });
        test('testing length and space', () => {
            expect(hashset.length()).toBe(12);
            expect(hashset.space()).toBe(16);
        });
        test('keys()', () => {
            expect(hashset.keys().sort()).toEqual([
                'apple',     'banana',
                'carrot',    'dog',
                'elephant',  'frog',
                'grape',     'hat',
                'ice cream', 'jacket',
                'kite',      'lion',
            ]);
        });
        test('clear()', () => {
            hashset.clear();
            expect(hashset.has("apple")).toBe(false);
            expect(hashset.length()).toBe(0);
            expect(hashset.has("banana")).toBe(false);
            expect(hashset.space()).toBe(8);
        });
    });
});
