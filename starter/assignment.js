"use strict";
console.log("----Assignment Solution----");
/*
const country = "Nigeria";
const continent = "African";
let population = 50;
//population++;
console.log(population);
let isIsland = false;
let language = "English language";

const finland = 6;
console.log(finland > population);
const averagePopulation = 33;
console.log(population < averagePopulation);

const description =
  country +
  " " +
  "is in" +
  " " +
  continent +
  "," +
  " " +
  "and its" +
  " " +
  population +
  " " +
  "millon people speak" +
  " " +
  language +
  ".";
console.log(description);

console.log(country);
console.log(continent);
console.log(population);
console.log(language);

console.log(typeof isIsland);
console.log(typeof country);
console.log(typeof continent);
console.log(typeof population);
console.log(typeof language);

const description2 = `${country} is in ${continent}, and it is ${population} millon people speak ${language}.`;
console.log(description2);

if (population > averagePopulation) {
  console.log(`${country}'s population is ${population} above average`);
} else {
  console.log(
    `${country}'s population i ${
      averagePopulation - population
    } millon below average`
  );
}

// Type Conversion and Coercion
console.log("9" - "5"); // -> 4
console.log("19" - "13" + "17"); // -> 617
console.log("19" - "13" + 17); // -> 23
console.log("123" < 57); // -> false
console.log(5 + 6 + "4" + 9 - 4 - 2); // -> 1143


// Equality Operators: == vs. ===

const numNeighbours = Number(
  prompt("How many neighbour countries does your contry have?")
);

if (numNeighbours === 1) {
  console.log("Only 1 border!");
} else if (numNeighbours > 1) {
  console.log("More than one border");
  1;
} else {
  console.log("No border");
}
*/
/*
// Logical OPerators
const country = "Nigeria";
const continent = "African";
const population = true;
const language = true;
const isIsland = false;

if (language && population && !isIsland) {
  console.log(`You should live in ${country}:`);
} else {
  console.log(`${country} does not meet your criteria: `);
}


// The Switch Satement

const language = "spanish";

switch (language) {
  case "chinese":
  case "mandarin":
    console.log("MOST number of native speakers!");
    break;
  case "spanish":
    console.log("2nd place in number of native speakers");
    break;
  case "english":
    console.log("3rd place");
    break;
  case "hindi":
    console.log("Number 4");
    break;
  case "arabic":
    console.log("5th most spoken language");
    break;
  default:
    console.log("Great language too :D");
}

// The Conditional (Ternary) Operator
const country = "Nigeria";
const continent = "African";
let population = 130;
population > 33
  ? console.log(`${country}'s population is above average`)
  : console.log(`${country}'s population is below average`);

console.log(
  `${country}'s population is ${population > 33 ? "above" : "below"} average`
);

const countriesPopulation =
  population > 33
    ? `${country}'s population is above average`
    : `${country}'s population is below average`;

console.log(countriesPopulation);

let population2;
if (population > 33) {
  population2 = `${country}'s population is above average`;
} else {
  population2 = `${country}'s population is below average`;
}

console.log(population2);

//  Write your code below. Good luck! 🙂 
const bill = 430;

const tip = bill >= 50 && bill <= 300 ? 0.15 * bill : 0.2 * bill;
const finalValue = bill + tip;
console.log(
  `The bill was ${bill}, the tip was ${tip}, and the total value ${finalValue}`
);

if (bill >= 50 && bill <= 300) {
  console.log(
    `The bill was ${bill}, the tip was ${
      0.15 * bill
    }, and the total value ${finalValue}`
  );
} else {
  console.log(
    `The bill was ${bill}, the tip was ${
      0.2 * bill
    }, and the total value ${finalValue}`
  );
}
*/
/*
// javascript fundamental--part2
// Functions
function describeCountry(country, population, capitalCity) {
  return `${country} has ${population} millons people and its capital city is ${capitalCity}`;
}

const aboutCountry1 = describeCountry("Nigeria", 300, "Lagos");
console.log(aboutCountry1);

const aboutCountry2 = describeCountry("Finland", 6, "Helsinki");
console.log(aboutCountry2);

const aboutCountry3 = describeCountry("Poturgal", 50, "Charis");
console.log(aboutCountry3);

// Function Declarations vs. Expressions
function percentageOfWorld1(country, populationValue) {
  const calcPercentage = (populationValue / 7900) * 100;
  return ` ${country} has ${populationValue} million people, so it's about ${calcPercentage}% of the world population`;
}

const population1 = percentageOfWorld1("China", 1441);
const population2 = percentageOfWorld1("Nigeria", 300);
const population3 = percentageOfWorld1("Portugal", 50);

console.log(population1);
console.log(population2);
console.log(population3);

//  function expression
const percentageOfWolrd2 = function (country2, populationValue2) {
  const calcPercentage2 = (populationValue2 / 7900) * 100;
  return ` ${country2} has ${populationValue2} million people, so it's about ${calcPercentage2}% of the world population`;
};

const population1a = percentageOfWorld1("China", 1441);
const population2b = percentageOfWorld1("Nigeria", 300);
const population3c = percentageOfWorld1("Portugal", 50);

console.log(population1a);
console.log(population2b);
console.log(population3c);

// Arrow function

const percentageOfWolrd3 = (country3, populationValue3) => {
  const calcPercentage3 = (populationValue3 / 7900) * 100;
  return ` ${country3} has ${populationValue3} million people, so it's about ${calcPercentage3}% of the world population`;
};

const population1d = percentageOfWorld1("China", 1441);
const population2e = percentageOfWorld1("Nigeria", 300);
const population3f = percentageOfWorld1("Portugal", 50);

console.log(population1d);
console.log(population2e);
console.log(population3f);
*/

// Functions Calling Other Functions

function percentageOfWorld1(populationValue) {
  // const calcPercentage = (populationValue / 7900) * 100;
  return (populationValue / 7900) * 100;
}

const describePopulation = function (country, population) {
  const populationNew = percentageOfWorld1(population);
  return `${country} has ${population} million people, which is about ${populationNew}% of the world`;
};

console.log(describePopulation("Nigeria", 1441));
