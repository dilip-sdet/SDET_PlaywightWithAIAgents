class Father{
    eat(){
        console.log("Father is eating");
    }
}

class Son extends Father{
    walk(){
        console.log("Son is walking");
    }
}

let s = new Son();
s.eat();
s.walk();
let f = new Father();
f.eat();