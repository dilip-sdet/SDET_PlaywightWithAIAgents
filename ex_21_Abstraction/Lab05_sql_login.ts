interface GmailLogin{
    link:string,
    email: string,
    password: string,
    button:string
}

interface user extends GmailLogin{
    email: string,
    password: string,
    button:string
}

let gmailValue:user={
    link: "gmail.com",
    email: "abc123@gmail.com",
    password: "@abc123",
    button: "Submit"
}

console.log("Open a link: ", gmailValue.link);
console.log("Fill the username: ", gmailValue.email);
console.log("Fill the password: ", gmailValue.password);
console.log("Click the Submit button: ", gmailValue.button);