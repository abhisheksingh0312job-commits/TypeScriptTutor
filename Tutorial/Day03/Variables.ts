// //Variables are the building blocks of any programming language. 
// // They are used to store data that can be used and manipulated throughout the program. 
// // In TypeScript, you can declare variables using the `let`, `const`, or `var` keywords.

// // The `let` keyword is used to declare a variable that can be reassigned later. 
// // It has block scope, which means it is only accessible within the block it is declared in.
// //Syntax is as follows:
// //    KeyWord VariableName: DataType = Value;




// let Name1: string = "TypeScript";
// console.log(Name1); // Output: TypeScript

// // The `const` keyword is used to declare a variable that cannot be reassigned. It also has block scope.
// const pi: number = 3.14;
// console.log(pi); // Output: 3.14

// // The `var` keyword is used to declare a variable that can be reassigned. 
// // It has function scope, which means it is accessible throughout the entire function it is declared in. 
// // However, it is generally recommended to use `let` and `const` instead of `var` to avoid issues with variable hoisting and scope.
// var age: number = 10;
// console.log(age); // Output: 10 

// //let and const are block scoped, while var is function scoped.
// //LET USE LET when you want to reassign a variable, and 
// // CONST when you want to declare a constant value that should not be reassigned.


// //FUNCTIONAL SCOPE :FUNCTIONAL SCOPE refers to the scope of variables that are declared within a function.


// function myFunction(arr:(string|number)[]) 
//         {
//             for(let d of arr)      
//             {
//                 if (typeof(d) === "string") 
//                 {
//                 console.log("The variable is a string: " + d);
//                 }
//                 else if(typeof(d) === "number") 
//                 {
//                 console.log("The variable is a number: " + d);
//                 }
//             }
//         }
// console.log(myFunction(["Hello", "World", 1, "TypeScript", 2, "Programming"]));



// console.log("========================================================================");

let collect: (string|number)[] = ["Hello", "World", 1, "TypeScript", 2, "Programming"];


// for(let d of collect){
//     console.log(d);
// }

// for(let i in collect){
//     console.log(collect[i]);
// }

// for(let i = 0; i < collect.length; i++){
//     console.log(collect[i]);
// }


console.log("============================While Loop============================================");


let i = 0;

while(i < collect.length){
    console.log(collect[i]);
    i++;
}

console.log("============================do While Loop============================================");

let j = 0;
do{
    console.log(collect[j]);
    j++;
} while(j < collect.length)


console.log("============================Switch case============================================");

let day= 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;          
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
        break;
}
