async function riskyTest() {
    try {
        let data = await Promise.reject("Element not found");
        console.log(data);
    } catch (err) {
        console.log("Test failed:", err);
    }
}

riskyTest()