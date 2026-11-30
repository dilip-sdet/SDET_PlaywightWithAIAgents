class Student {
    constructor(name = "Unknown", age = 0) {
        this.name = name;
        this.age = age;
    }
}

let s1 = new Student();
let s2 = new Student("Dilip", 28);

console.log(s1);
console.log(s2);