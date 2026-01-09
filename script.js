// 1. Round a Number
// Round the number 4.7 using Math.round().

// let roundNum = 4.7;
// console.log(Math.round(roundNum));


// 2. Ceil a Decimal
// Use Math.ceil() to round 5.3 up to the next whole number.

// let ceilNum = 5.3;
// console.log(Math.ceil(ceilNum));


// 3. Floor a Decimal
// Use Math.floor() to round 8.9 down to the previous whole number.


// let floorNum = 8.9;
// console.log(Math.floor(floorNum));


// 4. Generate a Random Number (0–1)
// Create a function that returns a random number between 0 and 1 using
// Math.random().


// console.log(Math.floor(Math.random()*2));


// 5. Random Integer (0–9)
// Generate a random whole number between 0 and 9.


// const randomWholeInteger = Math.floor(Math.random()*10);
// console.log(randomWholeInteger);


// 6. Random Integer (1–100)
// Generate a random integer between 1 and 100.


// const randomInteger = Math.ceil(Math.random()*100);
// console.log(randomInteger);


// 7. Convert String to Integer
// Use parseInt() to convert the string "42" into a number.

// let str = "42";
// let stingToInteger = parseInt(str);
// console.log(stingToInteger);


// 8. Convert String to Float
// Use parseFloat() to convert "3.14159" into a floating point number.


// let str = "3.14159";
// let stringToFloat = parseFloat(str);
// console.log(stringToFloat);


// 9. Round User Input
// Take a number from a form input, round it, and display the result on the page.

// function roundNumber (){
//  let inputValue = document.querySelector("#numberInput");
//  let rounded = Math.round(parseFloat(inputValue));
//  document.querySelector("#result").innerHTML += "The Rounded Text" + rounded; 
// }

// 10. Dice Simulator
// Simulate a 6-sided dice roll (returns a number between 1 and 6).


// function rollDice(){
//  let diceNumber = Math.ceil(Math.random()*6);
//  document.querySelector("#result").innerHTML += "Your Rolled" + diceNumber;
// }


// 11. Temperature Rounding
// Round a temperature value (e.g., 36.6) to the nearest integer using Math.round().


//  let temperature = 36.6;
//  let rounded = Math.round(temperature);
// console.log(rounded);


// 12. Ceil Shopping Price
// If the product price is $9.25, use Math.ceil() to charge the user $10.

// let price = 9.25;
// let Shopping = Math.ceil(price);
// console.log(Shopping);


// 13. Parse and Add
// Convert two string numbers like "10" and "5.5" using parseInt() and
// parseFloat() and add them.


// let num1 = "5.5";
// let num2 = "10";

// let n1 = parseInt(num1);
// let n2 = parseFloat(num2);

// console.log(n1 + n2);


// 14. Random Even Number (2–20)
// Generate a random even number between 2 and 20.


// let randomNum = Math.floor(Math.random() * 10 + 1) *2;
// console.log(randomNum);



// 15. Check if Parsed Value is a Number
// Write a function that checks if parseInt(input) is a valid number (not NaN).

// function inValidInput(input){
//   let parsedValue = parseInt(input);
//   return !isNaN(parsedValue); 
// }


// 16. Round All Prices in Array
// Given an array of prices with decimals, return a new array with all prices rounded.


// let price = [10.2 , 9.4 , 7.4 , 2.2 , 6.9];
// let rounded = [];

// for( let i = 0; i<price.length; i++){
//  rounded.push(Math.round(price[i]));
// }

// console.log(rounded);

// 17. Simulate Coin Toss
// Use Math.random() to simulate a coin toss that returns "Heads" or "Tails".

// function toss(){
//  let result =  Math.floor(Math.random()*2);
//  if(result === 0){
//   console.log("Head");
//  }else{
//   console.log("Tail");
//  }
// }
// toss();

// 18. Random Integer within Range (Min–Max)
// Create a function that returns a random integer between any two numbers (inclusive).

// function randomInRange(min , max){
//  return Math.floor(Math.random()* (max - min +1)) + min;
// }

// console.log(randomInRange(1, 10));



// 19. Extract Number from Text
// Use parseFloat() to extract the number from "Total: 45.90 USD".


// let num = "45.90 USD";
// let floating = parseFloat(num);

// console.log(floating);




// 20. Round to Nearest 0.5
// Given a decimal number, round it to the nearest 0.5 (e.g., 4.3 → 4.5, 4.1 → 4.0).


// let dNum = [4.3 , 4.1];
// if(dNum === 4.3){
//  console.log(4.5);
// }else{
//  console.log(4.0);
// }

// function roundToHalf(num) {
//   return Math.round(num * 2) / 2;
// }

// console.log(roundToHalf(4.3) ); // 4.5);
// console.log(roundToHalf(4.1) ); // 4.0);
// console.log(roundToHalf(4.75)); // 5.0);
// console.log(roundToHalf(2.24)); // 2.0);
// console.log(roundToHalf(2.26)); // 2.5);

