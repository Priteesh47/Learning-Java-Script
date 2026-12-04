// function are main building blocks of programs

//d one thing time and again use functions (DRY PRINCIPLE)= DONOT REPEAT YOURSELF (SOC): SEPERATION OF CONCERN
//FUNCTION TAKES INPUT USES LOGIC AND RETURNS OUTPUT
//functions must do only 1 task

//SYNTAX: ES5 ES6

//ES5

// function fnAME() {
//   //LOGIC
//   //RETURNS OUTPUT
// }

//WRITE A FUNCTION TO ADD TWO NO

//ES5

//FUNCTION DECLARATION INITIALIZATION
//INPUTS HERE ARE KNOWN AS PARAMETERS /ARGUMENTS
// function sum(num1, num2) {
//   //HERE NUM1 AND NUM2 IS PARAMETERIZED FUNCTIONS
//   const result = num1 + num2;
//   return result;
// }

// //INPUT DATA FROM USER
// const value1 = +prompt("Enter first number");
// const value2 = +prompt("Enter second number");

// const answer = sum(value1, value2);
// alert(answer);

// //Now for the substraction of two numbers

// function substract(num3, num4) {
//   const minus = num3 - num4;
//   return minus;
// }

// const value3 = +prompt("Enter first number");
// const value4 = +prompt("Enter second number");

// const final = substract(value3, value4);

// alert(final);

// //Now for multiplication of two numbers

// function product(num6, num7) {
//   const multiplication = num6 * num7;

//   return multiplication;
// }

// const value6 = +prompt("Enter first number");
// const value7 = +prompt("Enter second number");

// const final_Outcome = product(value6, value7);

// alert(final_Outcome);

// function division(num8, num9) {
//   const divide = num8 / num9;
//   return divide;
// }

// const num8 = +prompt("Enter any numbers");
// const num9 = +prompt("Enter any numbers");

// const final_Outcome_after_divide = division(num8, num9);
// alert(final_Outcome_after_divide);

// console.log(sum(10, 8));
// console.log("priteesh", "Lamichhane");

//WAP AREA OF CIRCLE

// function area_of_circle(radius) {
//   return 3.14 * +radius * +radius;
// }

//calling

// area_of_circle(5);

// function perimeter_of_circle(radius) {
//   const perimeter = 2 * 3.14 * radius;
//   return perimeter;
// }

// const radius = +prompt("Enter any numbers");

// const finalanswer = perimeter_of_circle(100);
// alert(finalanswer);

//ES6 FUNCTION:
// 1. Arrow function: prefer to use the ES6 FUNCTIONALITY IN YOUR CODE

//FUNCTION DEFINED
// const sum = (num1, num2) => {
//   const addition = num1 + num2;
//   return addition;
// };

// //FUNCTION CALLED

// console.log(sum(10, 9));

// //2. DEFAULT FUNCTIONS: WHEN WE OPEN THE WEB THE PAGINATION ALWAYS BEGINS FROM THE 1 DEFAULT FUNCTION IS THE MAIN REASON

// const pagination = (page) => {
//   return `page_number ${page}`; //STRING LITERALS
// };

// console.log(pagination(2));

// const paginations = (pana) => {
//   return `page_number ${pana}`;
// };

// console.log(paginations(9));

// const paginatiions = () => {
//   return `page is ${paginatiions}`;
// }; in arrow function detail is called below only

// console.log(paginatiions(10));

// const welcome = (user = "user") => {
//   return `Welcome ${user}`;
// };

// console.log(welcome("raktim"));
// console.log(welcome());

// //PARAMETERIZED FUNCTION

// const users = ({ user1, user2 = "user", user3 }) => {
//   return `${user1}, ${user2}, ${user3}}`;
// };

// console.log(users({ user1: "r", user3: "m" }));

//When we do targeted attack in that case parameterized function is the best

//when we have more than 2 paramters or 2 use parameterized function

//WAP TO CALCULATE VOLUME OF CUBOID F= L*B*h

// const volumeofcuboid = (length, breadth, height) => {
//   return length * breadth * height;
// };

// console.log(volumeofcuboid(10, 20, 30));

// const areaofcircle = (radius) => {
//   return 3.14 * radius * radius;
// };

// console.log(areaofcircle(10));

// //keep an eye on closure functions

// //5. IFES(immediately invoked functional expression)

// //wrapping an arrow function is IFES
// ((a = 1) => {
//   console.log("IFES", a);
// })();

//while creating application for first time i need to add data in that scneario use IIFE
//Function can return primitve data type/complex data type/function
//Closure functions: When we create function can that functions can be used in 4 places counter is used.

//clousre gives function itself as output.

// let count = 1;
// const counter = () => {
//   const increment = count + 1;
//   return increment;
// };

// //DRY

// console.log(counter);

// const counter = () => {
//   let count = 1;
//   return () => {
//     const increment = count++;
//     return increment;
//   };
// };

// const counterA = counter();
// const counterB = counter();

// console.log(counterA()); //DASHAIN DAYS LEFT
// console.log(counterA());

// console.log(counterB()); //TIHAR DAYS LEFT
// console.log(counterB());

// WHEN FINCTION IS DEIFNED AND CALL WE CANNOT SEE DATA FROM OUTSIDE MODIFY. BUT CAN MODIFY INSIDE
//VARIABLE WHICH IS KEPT INSIDE THE FUNCTION AND TRACK: PRIVATE VARIABLE

//TO BE A CLOSURE FUNCTION PRIVATE VARIABLE NEEDS TO BE THERE
//CLOSURE FOR ENCAPSULATION DATA HIDING like for secret datas

//Local Variables
//Global Variables
//Lexical scoping
