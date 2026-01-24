"use strict";
/*
// Values and variables
let js = "Amazing";
// if (js === "Amazing") alert("Javascript is fun");
console.log(40 + 8 + 23 - 10);

console.log("Nofisat");
console.log(23);

let firstName = "Nofisat";

console.log(firstName);
console.log(firstName);
console.log(firstName);
console.log(firstName);

let jonas_maltida = "JM";
let $function = 27;

let person = "jonas";
let PI = 3.1415;

let myFirstJob = "Programmer";
let myCurrentJob = "Teacher";

let job1 = "progrmmer";
let job2 = "teacher";
*/
/*
// Data types

let JavascriptIsFun = true;
console.log(JavascriptIsFun);

console.log(typeof true);
console.log(typeof JavascriptIsFun);
console.log(typeof 23);
console.log(typeof "Nofisat");

JavascriptIsFun = "Yes!";
console.log(typeof JavascriptIsFun);

let year;
console.log(year);
console.log(typeof year);

year = 1997;
console.log(typeof year);

console.log(typeof null);
*/
/*
// let, const and var

let age = 30;
age = 31;

const birthyear = 1991;
// birthyear = 1997;
// const job;

var job = "programmer";
job = "Teacher";

lastName = "Titilayo";
console.log(lastName);
*/
/*
//Basic Operators

// Math operators
const now = 2026;

const ageNofty = now - 2003;
const ageSharon = now - 2005;
console.log(ageNofty, ageSharon);

// 3 ** 2 means 2 to the power of 3 = 2 * 2 * 2
console.log(ageNofty * 2, ageSharon / 2, 3 ** 2);

const firstName = "Nofisat";
const lastName = "Titilayo";
console.log(firstName + " " + lastName + " " + "is my precious name");

// Assignment operetors
let x = 10 + 5; // 15
x += 10; // x = x + 10 = 25
x *= 4; // x = x * 4 = 100
x++; // x = x + 1 = 101
x--; // x = x - 1 = 100
x--; // x = x -1 = 99
console.log(x);

// comparirison operators
console.log(ageNofty > ageSharon); //>, <, >=, <=
console.log(ageSharon >= 18);

const isFullAge = ageSharon >= 18;
console.log(isFullAge);

console.log(now - 2003 > now - 2005);


// operator precedence

const now = 2026;
const ageNofty = now - 2003;
const ageSharon = now - 2005;

console.log(now - 2003 > now - 2005);

let x, y;
x = y = 25 - 10 - 5; //x = y = 10, x = 10
console.log(x, y);

const averageAge = (ageNofty + ageSharon) / 2;
console.log(ageNofty, ageSharon, averageAge);
*/
/*
// strings and tempelate literals
const firstName = "Nofisat";
const job = "Programmer";
const birthYear = "2003";
const year = "2026";

const nofty =
  "I'm " + firstName + ", a " + (year - birthYear) + " years old " + job + "!";
console.log(nofty);

const noftyNew = `I'm ${firstName}, a ${year - birthYear} year old ${job} !`;
console.log(noftyNew);

console.log(`just a regular string...`);

console.log(
  "String with \n\
multiple \n\
lines"
);

console.log(`string with
multiple
lines`);
*/

/*
// if else statement

const age = 15;

if (age >= 18) {
  console.log("Sarah can start driving license");
} else {
  const yearLeft = 18 - age;
  console.log(`Sarah is too young. wait another ${yearLeft} years :`);
}

const birthYear = 2003;

let century;

if (birthYear <= 2000) {
  century = 20;
} else {
  century = 21;
}

console.log(century);
*/
/*
// Type conversion
const inputYear = "2003";
console.log(Number(inputYear), inputYear);
console.log(Number(inputYear) + 18);

console.log(Number("jonas"));
console.log(typeof NaN);
console.log(String(23), 23);

// Tpye coercion
console.log("I am " + 23 + " years old");
console.log("23" - "10" - 3);
console.log("23" * 2);
console.log("23" / 2);

let n = "1" + 1;
n = n - 1;
console.log(n);

// Truthy and falsy values
console.log(Boolean(0));
console.log(Boolean(undefined));
console.log(Boolean("jonas"));
console.log(Boolean({}));
console.log(Boolean(""));

const money = 100;

if (money) {
  console.log("Don't spend it all;)");
} else {
  console.log("You shold get a job!");
}

let height = 0;

if (height) {
  console.log("YAY, Height is defined!");
} else {
  console.log("Height is not defined");
}
*/
/*
// Equality operators == vs ===

const age = 18;

if (age === 18) console.log("You just become an adult! (stricly)");

if (age == 18) console.log("You just become an adult! (loose)");

const favourite = Number(prompt("What is your favourite number?"));
console.log(favourite);
console.log(typeof favourite);

if (favourite === 23) {
  console.log(`Cool! ${favourite} is an amazing number!`);
} else if (favourite === 7) {
  console.log(`why is ${favourite} your you favourite number!`);
} else if (favourite === 9) {
  console.log(`why is ${favourite} your you favourite number!`);
} else {
  console.log("Number is not 23 or 7 or 9");
}

if (favourite !== 23) console.log("Why not 23?");


// logical Operators

const hasDriverLincecse = true;
const hasGoodVision = false;
console.log(hasDriverLincecse && hasGoodVision);
console.log(hasDriverLincecse || hasGoodVision);
console.log(!hasDriverLincecse);

// if (hasDriverLincecse && hasGoodVision) {
//   console.log("Sarah is able to drive!");
// } else {
//   console.log("someone else should drive...");
// }

const isTired = false;
console.log(hasDriverLincecse && hasGoodVision && isTired);

if (hasDriverLincecse && hasGoodVision && !isTired) {
  console.log("Sarah should rest for now");
} else {
  console.log("someone else should drive...");
}
*/
/*
// The switch statement

const day = "Thursday";

switch (day) {
  case "monday":
    console.log("Plan course structure");
    console.log("Go to coding meetup");
    break;
  case "Tuesday":
    console.log("Prepare theory video");
    break;
  case "Wednesday":
  case "Thursday":
    console.log("Write code examples");
    break;
  case "Friday":
    console.log("Record video");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Enjoy the weekend");
    break;
  default:
    console.log("Not a valid day");
}

// if else statament
if (day === "monday") {
  console.log("Plan course structure");
  console.log("Go to coding meetup");
} else if (day === "Tuesday") {
  console.log("Prepare theory video");
} else if (day === "Wednesday" || day === "Thursday") {
  console.log("Write code examples ");
} else if (day === "Friday") {
  console.log("Record video");
} else if (day === "Saturday" || day === "Sunday") {
  console.log("Enjoy the weekend ");
} else {
  console.log("Not a valid day");
}


// Statements and expressions

// Statements
3 + 4;
1991;
true && false && !false;

//expressions
if (23 > 10) {
  const str = "23 is bigger";
}

const me = "Nofisat";
console.log(`I'm ${2037 - 2003} years old ${me}`);

const age = 23;
age >= 18
  ? console.log("I like to drink wine")
  : console.log("I like to drink water");

const drink = age >= 18 ? "wine" : "water";
console.log(drink);

let drink2;
if (age >= 18) {
  drink2 = "wine";
} else {
  drink2 = "water";
}

console.log(drink2);
console.log(`I like to drink ${age >= 18 ? "wine" : "water"}`);
*/
/*
// .....Javascript fundamentals part2.....
// using strict mode

let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log("I can drive :D");

// Reserved words
// const interface = "Audio";
// const private = 534;

// Function

function logger() {
  console.log("My name is Nofisat");
}

logger();
logger();
logger();

// function declation
function fruitProcessor(apples, oranges) {
  // console.log(apples, oranges);
  const juice = `Juice with ${apples} apples and ${oranges} oranges`;
  return juice;
}
// fruitProcessor(5, 0);
const applejuice = fruitProcessor(5, 0);
console.log(applejuice);
// console.log(fruitProcessor(5, 0));

const appleOrangeJuice = fruitProcessor(2, 3);
console.log(appleOrangeJuice);

const num = Number("23");
console.log(num);

// Another function declation
function calcAge1(birthYear) {
  return 2026 - birthYear;
}

const age1 = calcAge1(2009);
console.log(age1);

// function Expression

const calcAge2 = function (birthYear) {
  return 2026 - birthYear;
};

const age2 = calcAge2(2009);
console.log(age1, age2);

// Arrow function
// single lines of code
const calcAge3 = (birthYear) => 2026 - birthYear;
const age3 = calcAge3(2009);
console.log(age3);

// mores line of codes
const yearsLeftUntilRetirement = (birthYear, firstName) => {
  const age = 2026 - birthYear;
  const retirement = 65 - age;
  // return retirement;
  return `${firstName} retires in ${retirement}`;
};

console.log(yearsLeftUntilRetirement(2009, "Rofiat"));
console.log(yearsLeftUntilRetirement(2003, "Nofisat"));
*/

//  Functions Calling Other Functions

function cutFruitPieces(fruit) {
  return fruit * 4;
}

function fruitProcessor(apples, oranges) {
  const applePieces = cutFruitPieces(apples);
  const orangePieces = cutFruitPieces(oranges);
  const juice = `Juice with ${applePieces} apples piece and ${orangePieces} oranges pieces`;
  return juice;
}

console.log(fruitProcessor(2, 3));

const calcAge = function (birthYear) {
  return 2026 - birthYear;
};

const yearsLeftUntilRetirement = function (birthYear, firstName) {
  const age = calcAge(birthYear);
  const retirement = 65 - age;

  if (retirement > 0) {
    console.log(`${firstName} retires in ${retirement} years`);
    return retirement;
  } else {
    console.log(`${firstName} has already retired`);
    return -1;
  }
};

console.log(yearsLeftUntilRetirement(2003, "Nofty"));
console.log(yearsLeftUntilRetirement(1949, "sharon"));
