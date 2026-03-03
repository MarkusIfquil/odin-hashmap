import { HashMap } from "./hashmap.js";

test("has correct interface", () => {
    expect("HashMap.get").toBeDefined();
    expect("HashMap.set").toBeDefined();
});

test("sets and gets same correctly", () => {
    let m = new HashMap();
    m.set("dog", 2);
    expect(m.get("dog")).toBe(2);
});

test("sets twice", () => {
    let m = new HashMap();
    m.set("dog", 2);
    m.set("dog", 4);
    expect(m.get("dog")).toBe(4);
});

test("clears", () => {
    let m = new HashMap();
    m.set("dog", 2);
    m.clear();
    expect(m.get("dog")).toBeNull();
});

test("growth", () => {
    let m = new HashMap();

    m.set("apple", "red");
    m.set("banana", "yellow");
    m.set("carrot", "orange");
    m.set("dog", "brown");
    m.set("elephant", "gray");
    m.set("frog", "green");
    m.set("grape", "purple");
    m.set("hat", "black");
    m.set("ice cream", "white");
    m.set("jacket", "blue");
    m.set("kite", "pink");
    m.set("lion", "golden");
    m.set("blah", "bleh");
    m.set("eh", "bleh");
    m.set("what", "bleh");
    m.set("nothing", "bleh");
    m.set("something", "bleh");
    expect(m.capacity).toBe(32);
    expect(m.get("apple")).toBe("red");
    expect(m.get("nothing")).toBe("bleh");
});

test("length method", () => {
    let m = new HashMap();
    expect(m.length()).toBe(0);
    m.set("dog", 2);
    expect(m.length()).toBe(1);
    m.clear();
    expect(m.length()).toBe(0);
});

test("keys method", () => {
    let m = new HashMap();
    expect(m.keys().length).toBe(0);
    m.set("dog", 2);
    expect(m.keys()).toStrictEqual(["dog"]);
});

test("values method", () => {
    let m = new HashMap();
    expect(m.values().length).toBe(0);
    m.set("dog", 2);
    expect(m.values()).toStrictEqual([2]);
});

test("entries method", () => {
    let m = new HashMap();
    expect(m.entries().length).toBe(0);
    m.set("dog", 2);
    expect(m.entries()).toStrictEqual([["dog", 2]]);
});
