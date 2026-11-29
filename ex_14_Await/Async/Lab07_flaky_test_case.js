function createFlakyAPIs(successAttempt){
    let attempt = 0;
    return function () {
        attempt++;
        if (attempt < successAttempt) {
            return Promise.reject("Attempt " + attempt + ": failed");
        }
        return Promise.resolve("Attempt " + attempt + ": success!");
    };
}

async function retryTesting(){
    let s = createFlakyAPIs(3);

    try{
        let result = await s();
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
}

retryTesting();