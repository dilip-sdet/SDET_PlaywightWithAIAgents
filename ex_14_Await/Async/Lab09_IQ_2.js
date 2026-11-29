async function getStatus() {
    let status = await Promise.resolve(200);
    console.log("Status code:", status);
}
getStatus();