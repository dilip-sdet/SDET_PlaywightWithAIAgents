class Circle{
    #pi = 3.14;

    constructor(radius){
        this.r = radius;
    }

    areaOfCircle(){
        return this.#pi*(this.r)**2;
    }

    diameter(){
        return 2*this.r;
    }
}

let area = new Circle(10);
let areaofCicle = area.areaOfCircle()
console.log(`Area of Circle is ${areaofCicle}`)
console.log(`Diameter of a circle is ${area.diameter()}`);

