interface Calculator{
    add(a:number,b:number):number;
    subtract(a: number, b: number): number;
}

const calc: Calculator = {
    add: (a,b):number=>{
        return a+b;
    },
    subtract: (a, b):number=>{
        return a-b;
    }
}

calc.add(3,4);