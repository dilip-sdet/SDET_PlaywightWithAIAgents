interface Numbers {
    readonly a : number,
    readonly b : number
}

let valueAdd : Numbers = {
    a:10,
    b:20
}

console.log(valueAdd.a);
//valueAdd.b=10; we cannot reassign the property, if the property is tag readonly
console.log(valueAdd.b);