class Family{
    #daugther;

    constructor(name,daugther){
        this.name = name;
        this.#daugther = daugther;
    }

    getDaughter(){
        return this.#daugther;
    }

    setDaughter(newName){
        this.#daugther = newName;
    }
}

let myBaby = new Family("Dilip Kumar K", "Chinnu");
console.log(myBaby.getDaughter());
myBaby.setDaughter("Sanvika");
console.log(myBaby.getDaughter());