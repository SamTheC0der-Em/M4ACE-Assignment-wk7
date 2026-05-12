// 1.Variable Declaration
var num = 24;
console.log(num);

let carCompany = "Toyota";
console.log(carCompany);

// 2.Constant Declaration
const javascriptIsFun = true;
console.log(javascriptIsFun);

// 3. Data Types
let numbersOfStudent = 100;
const userStatus = "registered";
let isRed = false;
const studentData = {
  fisrtName: "Samuel",
  lastName: "Sunday",
  age: 18,
  favouriteColor: "blue",
};
const shoppingList = ["semovita", "eggs", "fruits", "beverages"];

console.log(numbersOfStudent, typeof numbersOfStudent);
console.log(userStatus, typeof userStatus);
console.log(isRed, typeof isRed);
console.log(studentData, typeof studentData);
console.log(shoppingList, typeof shoppingList);

// 4. Reassigning Variables
let userPassword = 765;
userPassword = 450;
console.log(userPassword);

// 5. Understanding const
const totalValue = 2500;
// totalValue = 3000;

// Arithmetic Operations

let totalIncome = 550 + 200;
console.log(totalIncome);

const ageDifference = 50 - 36;
console.log(ageDifference);

const productValue = 24 * 12;
console.log(productValue);

let averageLength = 100 / 2;
console.log(averageLength);

const remainder = 101 % 20;
console.log(remainder);

// Assignment Operators
let digit = 10;
digit += 1;
console.log(digit);

let nums = 200;
nums -= 150;
console.log(nums);

// Comparison Operators
// Task 8
let firstMonthSalary = 400;
let secondMonthSalary = 300;

if (firstMonthSalary > secondMonthSalary) {
  console.log("I need a better job");
} else if (firstMonthSalary < secondMonthSalary) {
  console.log("I have a good job");
} else {
  console.log("I am okay with my current job");
}

// Task 9

let x = 17;
let y = 25;

if (x >= y) {
  console.log("X is greater than Y");
}

if (x <= y) {
  console.log("X is less than Y");
}

//Task 10

let averageScore = 10;
let totalScore = "10";

if (averageScore == totalScore) {
  console.log("The values are the same");
} else {
  console.log("The values are not the same");
}

if (averageScore === totalScore) {
  console.log("The values are the same");
} else {
  console.log("The values are not the same");
}

// Logical Operators

const passMark = 50;
const numberOfStudents = 100;

if (passMark >= 50 && numberOfStudents <= 100) {
  console.log("You have promoted to next class");
} else {
  console.log("You have to write the exams again");
};


const readyForSchool = false;
const  hadBreakfast = true;

if (readyForSchool || hadBreakfast) {
    console.log('Going to School today will be amazing');
}else {
    console.log('I dont feel like going at all');
};

if (!passMark >= 50 && numberOfStudents <= 100) {
  console.log("You have promoted to next class");
} else {
  console.log("You have to write the exams again");
};


// let ageOfTheFisrtSon = 21;
// let ageOfTheSecondSon = 15;

// const result = 