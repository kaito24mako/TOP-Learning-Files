//// Array Basics ////

// Create an array
let fruits = ["apple", "pear", "orange", "banana"];
fruits[0];
fruits[3];
fruits.length;

// Access and change
fruits[1] = "mango";
fruits.push("grape");
fruits.shift(); 

// Loop through an array 
let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  numbers[i] = numbers[i] * 2
}
console.log(numbers);

//// Array Methods ////

// map 
let numbers = [2, 4, 6, 8]; 
let squared = numbers.map(num => num ** 2);
console.log(squared); 

// filter
let numbers = [5, 10, 15, 20, 25];
let greater = numbers.filter(num => num > 12);
console.log(greater);

// reduce
let numbers = [1, 2, 3, 4];
let sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum);

//// Combine Ideas ////

// Even numbers doubled
function doubleEvens(arr) {
  return arr
  .filter(num => num % 2 === 0)
  .map(num => num * 2); 
}
doubleEvens([1, 2, 3, 4, 5, 6]);

// Find the longest word 
function longestWord(words) {
  return words
    .reduce((acc, curr) => acc.length > curr.length ? acc : curr, "");
}
longestWord(["hi", "banana", "apple"]);

// Total price calculator 
function sumOfLowDoubled(prices) {
  return prices
  .filter(price => price < 5.00)
  .map(price => price * 2)
  .reduce((acc, curr) => acc + curr, 0);
}
sumOfLowDoubled([5.50, 3.25, 10.00, 4.75]);