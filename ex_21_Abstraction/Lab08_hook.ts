interface TestHook {
    (name: string): void;
}

let beforeEachHook: TestHook = function (name: string): void {
    console.log("[BEFORE] Setting up: " + name);
}

let afterEachHook: TestHook = function (name: string): void {
    console.log("[AFTER] Tearing down: " + name);
}

beforeEachHook("Login Test");
afterEachHook("Login Test");