let scenarioCreation = Promise.resolve("Scenario Creation is completed")
let testcaseCreation = Promise.resolve("Testcase Creation is completed")
let testExecution = Promise.resolve("Test Executio is completed")

Promise.all([scenarioCreation, testcaseCreation, testExecution]).then((response)=>{
    console.log(response);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("Code works successfully")
})
    