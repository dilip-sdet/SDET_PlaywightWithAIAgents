class PalywrightExecution{
    URL;
    constructor(URL){
        this.URL=URL;
    }
    open(){
        console.log("[Step 1] : Open the Browser");
        console.log(`URL is "${this.URL}"`);
    }
}
class ProvideURL extends PalywrightExecution{
    constructor(URL){
        super(URL);
    }
    accessLink(){
        console.log("Access the link");
    }
}
class Login extends ProvideURL{
    login(){
        super.open();
        super.accessLink();
        console.log(`Login to "The Testing Academy"`);
    }
}

let execution = new Login("https://courses.thetestingacademy.com/")
execution.login();