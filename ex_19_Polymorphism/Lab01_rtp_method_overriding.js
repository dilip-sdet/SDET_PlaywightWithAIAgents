class Animal {
    sound() {
        console.log("Animal Sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Bark");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Meow");
    }
}

let animal_cat = new Cat();
let animal_dog = new Dog();
animal_cat.sound();
animal_dog.sound();
