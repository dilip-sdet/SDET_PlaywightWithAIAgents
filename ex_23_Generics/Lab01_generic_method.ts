function getFirstResult<T>(result:T[]):T{
    return result[0]!;
}

let firstNumber = getFirstResult<number>([200, 400, 500]);
let firstString= getFirstResult<string>(["Login", "Signup", "Cart"]);
let firstBoolean = getFirstResult<boolean>([true, false, true]);

console.log("First code:", firstNumber);
console.log("First test:", firstString);
console.log("First test:", firstBoolean);