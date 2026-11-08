// console.log("Hello World"); //print
//1. single line comment
//2. multi line comment

// the double backslash is used to write single line comment and the forward slash and asterisk is used to write multi line comment.
// this is the multi line comment (/**/)
/*
Primitive Data Types:

String, NUmber, Null, Boolean, undefined

- Default datatype is String
- Comment is simply used to understand the code. 


Complex Data Types:

// Object: (Object,Array, Date)
// */

// const string = "Priteesh is a good boy"; //String"; Character, Words and more

// const pi = 3.14; //Number

// //const largeNumber = BigInt(3.14); //BigInt Typecasting from integer to big int
// let x; //undefined variable cannot be used as the const use the variable let
// console.log(x);
// //console.log(largeNumber);

// const d = null;
// console.log(d); //null

// const is_male = true;
// console.log(is_male); //boolean

// //Type conversion or Type cohersion

// const value = "12";

// // console.log(typeof value); // use this to see the datatype

// console.log(typeof value);

// const actualNumber = Number(value); //Typecasting from string to number variables

// console.log(typeof actualNumber); //12

// //Convert no to string

// const Bu = 12;

// console.log(typeof Bu); //number

// const n = String(Bu);
// console.log(n, Bu); //seeing both of them together
// + is also used to convert the type conversion.

//Write the program that divides two numbers asking user for two no inputs.

const a = Number(prompt("Enter the first number"));
console.log(typeof a);
const b = Number(prompt("Enter the second number"));
const result = a / b;

alert(`The result of the division between ${a} and ${b} is ${result}`);

//Unary operators:
let val = 1;
val++; //increment operator : 2
val += 1; // increment operator: 3
// val--; //decrement operator

console.log(val); //console-log prints the value but it doesnt auto increment

// donot put the logics in the console.logs

//if else statements pending

//statements: two ways it could be processed first is if else second is switch case

/*
statement refers to conditional statements that are used to perform different actions based on different conditions. The if else statement is used to execute a block of code if a specified condition is true, and another block of code if the condition is false. The switch case statement is used to perform different actions based on different values of a variable or expression.
*/
