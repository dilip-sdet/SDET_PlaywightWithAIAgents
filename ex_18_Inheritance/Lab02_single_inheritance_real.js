class PlaywrigthBase{
    open(){
        console.log("Open the browser");
    }
    hitLink(){
        console.log("Access the link in browser");
    }
    close(){
        console.log("Close the browser")
    }
}

class Execution extends PlaywrigthBase{
    testexecution(){
        console.log("Test Execution is completed via Automation");
    }
}

let report = new Execution();
report.open();
report.hitLink();
report.testexecution();
report.close();