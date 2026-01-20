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
