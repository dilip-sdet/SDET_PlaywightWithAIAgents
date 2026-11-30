class Playwright_flow{
    name;
    static status = "pass";
    priority;

    constructor(name,priority){
        this.name=name;
        this.priority=priority;
    }

    static testcaseExecutionReport(){
        console.log(`The "${this.name}" is executed with "${this.priority}" priority. God Grace, test case is "${Playwright_flow.status}"`);
    }
}

let report = new Playwright_flow("Login Test Case", "high");
Playwright_flow.testcaseExecutionReport();
console.log(Playwright_flow.status);