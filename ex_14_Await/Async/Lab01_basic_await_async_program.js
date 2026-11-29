function apiRequest() {
    return new Promise(function (resolve) {
        resolve({ status: 200 });
    });
}


async function runAPIRequest() {
    let response = await apiRequest();
    console.log("API status:", response.status);
}

runAPIRequest();