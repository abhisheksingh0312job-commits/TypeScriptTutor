//Creating the function
function add(x: number, y: number): number {
    return x + y;
}
add(5, 10);
console.log(add(5, 10));


//Assignment of function to a variable
let sumdata=function(x: number, y: number): number {
    return x + y;
}
console.log(sumdata(5, 10));


//using the arrow function
let sumdata2 = (x: number, y: number): number => {
    return x + y;
}   
console.log(sumdata2(5, 10));

let sumdata3 = (x: number, y?: number,z: number=12): number => {
    return x+ (y || 0) +z;
}
console.log(sumdata3(5, 10));
console.log(sumdata3(5));

