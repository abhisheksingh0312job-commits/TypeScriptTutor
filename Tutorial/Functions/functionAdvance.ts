
let fun = (message: number):number => {
     return message**2;
}


function sum(f: (x: number) => number, ...values: number[]): number {

    let total = f(3);
    for (const value of values) {
        total += value;
    }
    return total;
}
console.log(sum(fun, 1, 2, 3));



type Operation = (x: number, y: number) => number;

function calculate(op: Operation, a: number, b: number): number {
    return op(a, b);
}

const addOperation: Operation = (x, y) => x + y;
const subtractOperation: Operation = (x, y) => x - y;
console.log(calculate(addOperation, 5, 3)); // Output: 8
console.log(calculate(subtractOperation, 5, 3)); // Output: 2





type Callback = (result: number) => void;
const addAsync:Callback = (result: number) => result**4;

console.log(addAsync(2)); // Output: 16


function data<T>(arg: T[]) {
    for(const item of arg) {
        console.log(item);
    }
}

const stringArray: string[] = ["Hello", "World", "TypeScript"];
data(stringArray);