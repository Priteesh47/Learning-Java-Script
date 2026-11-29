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
function sum(num1, num2) {
  //HERE NUM1 AND NUM2 IS PARAMETERIZED FUNCTIONS
  const result = num1 + num2;
  return result;
}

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

function area_of_circle(radius) {
  return 3.14 * +radius * +radius;
}

//calling

area_of_circle(5);

// function perimeter_of_circle(radius) {
//   const perimeter = 2 * 3.14 * radius;
//   return perimeter;
// }

// const radius = +prompt("Enter any numbers");

// const finalanswer = perimeter_of_circle(100);
// alert(finalanswer);

//ES6 FUNCTION

// NOW LEC 8
