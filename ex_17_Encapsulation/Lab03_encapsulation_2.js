class Family{
    #daugther;

    constructor(name,daugther){
        this.name = name;
        this.#daugther = daugther;
    }

    setDaughter(newName){
        this.#daugther = newName
        console.log(`My daughter name is ${this.#daugther}`)
    }
}

let myBaby = new Family("Dilip Kumar K", "Chinnu");
myBaby.setDaughter("Sanvika");