import { HashSet } from "./hashset.js";
test("initialized correctly", () => {
    const s = new HashSet();
    expect(s.length()).toBe(0);
});

test("insert method", () => {
    let s = new HashSet();
    s.insert(2);
    expect(s.length()).toBe(1);
    s.insert(2);
    expect(s.length()).toBe(1);
});

test("has method", () => {
    let s = new HashSet();
    s.insert(2);
    expect(s.has(2)).toBeTruthy();
    expect(s.has(1)).toBeFalsy();
});

test("remove method", () => {
    let s = new HashSet();
    s.insert(2);
    s.remove(2);
    expect(s.has(2)).toBeFalsy();
});
