// //Logical Operators: AND //OR //NOT

// //AND: CONDITION 1 && CONDITION 2 SATISFIED BOTH NEEDS TO BE SATISFIED

// const age = +prompt("Enter your age");

// age < 18
//   ? alert("You are not allowed to enter")
//   : alert("You are allowed to come to party");

// const drivingLicense = confirm("Do you have license")
//   ? alert("You are allowed to come to party")
//   : alert("Not allowed");

// const isAllowed =
//   age >= 18 && drivingLicense === true
//     ? "You are invited"
//     : "Sorry you are not allowed";

// alert(isAllowed);

//OR Operators : condition 1 || condition 2 : any one condition can be fulfled like and both is not mandate to be fulfiled

// const voterId = confirm("Do you have voter id ?");

// const nagarikta = confirm("Do you have nagarikta >");

// const eligible =
//   voterId || nagarikta ? "You are eligbile" : "You are not eligible";

// alert(eligible);

const user = prompt("Enter your name ?");
if (!user) {
  alert("User name is missing");
}
console.log(user);
