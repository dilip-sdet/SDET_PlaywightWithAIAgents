class Playwright_flow{
    name;
    status;
    priority;

    constructor(name,status,priority){
        this.name=name;
        this.status=status;
        this.priority=priority;
    }

    testcaseExecutionReport(){
        console.log(`The "${this.name}" is executed with "${this.priority}" priority. God Grace, test case is "${this.status}"`);
    }
}

let report = new Playwright_flow("Login Test Case", "pass", "high");
report.testcaseExecutionReport();