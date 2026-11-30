class ICICI {
    #balance;
    constructor(name, balance) {
        this.#balance = balance;
        this.name = name;
    }
    getBalance() {
        return this.#balance;
    }
    setBalance(balance, isCashier) {
        if (isCashier) {
            this.#balance = balance;
        } else {
            console.log("Not allowed")
        }
    }
}
let dk = new ICICI("Dilip Kumar K", 1000);
console.log(dk.getBalance());
dk.setBalance(10000000, false);
console.log(dk.getBalance());

let dk_father = new ICICI("Krishnaiah", 2000);
console.log(dk_father.getBalance());
dk_father.setBalance(300000, true);
console.log(dk_father.getBalance());