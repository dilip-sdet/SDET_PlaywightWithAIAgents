class DiningTable{
    sonName;
	constructor(name){
		this.sonName=name;
	}
	arriving(){
		console.log("Father is arriving to home");
	}
	
	waiting(){
		console.log(`${this.sonName} is waiting the father to have a dinner`);
	}
		
	fatherStarted(){
		console.log("father started the dinner");
	}
}

class Family extends DiningTable{
	constructor(name){
        super(name);
		this.name = name;
	}
	
	familyDinner(){
		super.fatherStarted();
		console.log("Rest of all started the Dinner");
	}
}

let familyFood = new Family("Dilip Kumar K");
familyFood.arriving();
familyFood.waiting();
familyFood.familyDinner();
console.log("Son name is", familyFood.name);		