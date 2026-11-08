// //conditional operators

// /*
// //ES5

// //IF / ELSE STATEMENTS
// //SWITCH CASE STATEMENTS

// SYNTAX:
// IF (condition) {}ELSE{CONDTION }

// //ES6

// TERNARY OPERATORS

// */

// // const gender = prompt("Enter your gender");

// // if (gender === "m") {
// //   console.log("You are male");
// //   //while checking condition it transforms the string into boolean and then checks the condition
// //   //when we check just using two == the answer not just comes in T and F it comes in others too.
// //   //When you check always use three === to check the condition because it checks the datatype and the value both.
// // } else {
// //   console.log("You are female");
// // }

// // //IF ELSE USUALLY TARGET ONLY THE TWO CONDITIONS
// // //IF IT IS MORE THAN TWO CONDITIONS THEN PIVOT TO SWITCH CASE.

// // //NOW CHECKING IF THE CONDITION MORE THAN THREE CONDITIONS

// // const day = +prompt("Enter day from 1 to 7");

// // switch (day) {
// //   case 1:
// //     alert("Sunday"); //OR
// //     //console.log("Sunday");
// //     break;
// //   case 2:
// //     alert("Monday");
// //     break;
// //   case 3:
// //     alert("Tuesday");
// //     break;
// //     case4: alert("Wednesday");
// //     break;
// //   case 5:
// //     alert("Thursday");
// //     break;
// //   case 6:
// //     alert("Friday");
// //     break;
// //   case 7:
// //     alert("Saturday");
// //     break;

// //   //if user write some random stuffs as an enginner we must handle that stuffs too for that use default case

// //   default:
// //     alert("Invalid credentials");
// // }

// //WAP that handles the gradings. //Logics //80% above: Distinction //70-79.99%:
// //First division //60-69.99%: Second division //50-59.99%: Third division //Below
// //50%: Fail

// const marks = +prompt("Enter your marks");
// console.log(marks);

// switch (marks) {
//   case marks < 99.99:
//     alert("Distinction and above");
//     break;

//   case marks >= 79.99:
//     alert("Distinction");
//     break;

//   case marks >= 69.99:
//     alert("First Division");
//     break;

//   case marks >= 59.99:
//     alert("Second Division");
//     break;

//   case marks > 50:
//     alert("FAIL");

//   default: //if user added random credentials then
//     alert("Invalid Credentials");
// }

// const incomeTax = +prompt("Enter the amount or salary");

// switch (true) {
//   case isNaN(incomeTax) || incomeTax < 0:
//     alert("Invalid Credentials");
//     break;
//   case incomeTax >= 100000:
//     alert("30% Tax");
//     break;

//   case incomeTax >= 70000:
//     alert("20% Tax");
//     break;

//   case incomeTax > 40000:
//     alert("15% Tax");
//     break;

//   case incomeTax > 20000:
//     alert("No Tax");
//     break;
// }

// const score = +prompt("Enter your percentage"); //82

// switch (
//   true //this true means alwasy true {
// ) {
//   case score >= 80:
//     alert("Distinction");
//     break;
//   case score >= 70 && score <= 79.99:
//     alert("First division");
//     break;

//   case score >= 60 && score <= 69.99:
//     alert("First division");
//     break;

//   case score < 60:
//     alert("You Failed the module");
//     break;

//   default:
//     alert("Invalid numbers");
// }

//ES6 Ternary Operators

const gender = prompt("Enter your gender");
gender == "m" || "male" ? alert("You are male") : alert("You are female");

/*

?: True
: False

//WAP to ask their drink order. (tea,coffee) You



*/

const drink = prompt("What do you want to drink ?");

drink == "tea" || drink == "T"
  ? alert(`You ordered tea`)
  : drink == "coffee" || drink == "C"
    ? alert(`You ordered coffee`)
    : alrt(`You ordered something else`);
