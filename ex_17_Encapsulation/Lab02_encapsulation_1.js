class Family{
    #daugther;

    constructor(name,daugther){
        this.name = name;
        this.#daugther = daugther;
    }

    getDaughter(){
        return this.#daugther;
    }

}

let myBaby = new Family("Dilip Kumar K", "Sanvika");
console.log(`My daughter name is ${myBaby.getDaughter()}`);
