function displayValue<T>(value:T[]):T{
	return value[1]!;
}

let numbers = displayValue<number>([100,200,300]);
let contents = displayValue<string>(["Dilip", "Kumar", "K"]);
let check = displayValue<boolean>([true, false, true]);

console.log("The number is ", numbers);
console.log("The contents is ", contents);
console.log("The check is ", check);