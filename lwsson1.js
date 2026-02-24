console.log("5" + 5);
console.log("5" - 5);
console.log("5" * "2");
console.log("10" / 2);
console.log(5 + true);
console.log("5" + true);
console.log(5 + null);
console.log(5 + undefined);

let word = "200";
let num = parseInt(word)
console.log(num +50);
let a= 25
let string = String(a)
console.log(string + " " + "years old")
console.log("10" - true) 
const celcius = 10
const fahrenheit = (celcius*9/5+32)
console.log(celcius)
console.log(fahrenheit)

const celsius1 = Number(prompt("Enter temperature in Celsius"));
const fahrenheit1 = (celsius1 * 9/5) + 32;
console.log(celsius1);
console.log(fahrenheit1);

let tb = Number(prompt("put  a budget number"))

let budget = Number(prompt("Enter your total budget:"));

let expense1 = Number(prompt("Enter expense 1:"));
let expense2 = Number(prompt("Enter expense 2:"));
let expense3 = Number(prompt("Enter expense 3:"));

let remaining = budget - (expense1 + expense2 + expense3);

console.log("Remaining budget:", remaining.toFixed(2));

if (remaining < 0) {
  console.log("Warning: You have overspent!");
}

console.log(!!"false" == !!"true");
console.log(0 || "JavaScript");
console.log(" " && 100);
console.log(null ?? "Fallback");
console.log(undefined ?? "Default Value");

let a1 = "42";
let b = "3.14";
let c = "hello";
let d = false;
let e = null;
let sum = Number(a1) + Number(b) + Number(d) + Number(e);
console.log(sum);