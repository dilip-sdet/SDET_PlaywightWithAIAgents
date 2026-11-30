class BrowserFunctionality{
    browser;
    isOpen;

    constructor(browser, isOpen){
        this.browser=browser;
        this.isOpen=isOpen;
        console.log(`${this.browser} status : ${this.isOpen}`);
    }

    open(){
        console.log(`${this.browser} is opening`);
    }

    close(){
        console.log(`${this.browser} is closed`);
    }
}

let chrome = new BrowserFunctionality("Chromium", true);
chrome.open();
chrome.close();

let firefox = new BrowserFunctionality("Firefox", true);
firefox.open();
firefox.close();