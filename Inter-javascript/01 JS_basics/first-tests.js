// Assign variable
let name = "Kaito";
let surname = "Watanabe";

console.log(name);
console.log(surname);

// Change variable
name = "Beatrice";

console.log(name);

// Assign variable that can't be re-assigned
const pi = 3.14;

console.log(pi);

// Data types 

let number = 54;  // Number 
let bigInt = 1234567890123456789012345678901234567890n;  // bigInt

let str = "Hello";  // Double quotes - simple
let str2 = 'I am Kaito'  // Single quotes - simple
let str3 = 'can embed another ${1 - 2}';  // Backticks - extended functionality

let nameChecked = true;  // Boolean 

let age = null;  // Null 

typeof true;  // Checks type of data 

// Calculations
console.log((3 + 2) - 76 * (1 + 1))

let a = 10;
console.log(a);
a = 24;
console.log(a);
let b = 7 * a;
console.log(b);

const max = 57;
const actual = max - 13;
const percentage = actual / max;
console.log(percentage);

console.log(10 % 3);  // division remainder

console.log(5 ** 2);  // exponentiation 

let incNum = 4;   
console.log(++incNum);  // increment (immediately)
console.log(incNum++);  // increment (use previous value)

let x = 123e5;   // 12300000
let y = 123e-5;  // 0.00123

let z = new Number(100);  // 100 becomes an object 
        
// mdn Basic Math module

const myInt = 5;
const myFloat = 6.667;

console.log(typeof myInt);  // check type of data 
console.log(typeof myFloat);

const oneDecimalPlace = myFloat.toFixed(1);  // fixed decimal 
console.log(oneDecimalPlace);

let myNumber = "74";
console.log(myNumber = Number(myNumber) + 3);  // Number() changes variable into number type

console.log(myNumber += 3);  // addition assignment (shortcut)
console.log(myNumber *= 2);  // multiplication assignment

console.log(5 === 3 + 2);  // equality (both value and type)
console.log(5 !== 3 + 2);  // non-equality (both value and type)
console.log(5 < 8);        // less than
console.log(5 <= 5);       // less than or equal to


// Strings 

const one = "Hello, ";
const two = "how are you?";
const joined = `${one}${two}`;  // Put together
console.log(joined);

three = "how are\nyou?";  // Insert break
console.log(three); 

console.log(one.concat(" ", two));  // Put together

console.log(two.length);  // Find length

console.log(two.charAt(1));  // Find letter

console.log(
    two.replace("how", "where")  // Replace
);

console.log(
    two.slice(0,3)  // Slice
);

// Conditionals

let hour = 12;   // if, else, else if
if (hour < 10) {
    greeting = "Good morning";  
} else if (hour < 20) {
    greeting = "Good day";
} else {
    greeting = "Good evening";  
} 

alert ( true || false );  // OR

let minute = 30;
if (hour == 12 && minute == 30) {   // AND
  alert( 'The time is 12:30' );
}

!(code);  // NOT

// Switch (simplify multiple conditionals)

let a = 2 + 2;  
switch (a) {
  case 3:
    alert( 'Too small' );
    break;
  case 4:
    alert( 'Exactly!' );
    break;
  case 5:
    alert( 'Too big' );
    break;
  default:
    alert( "I don't know such values" );
}

 // ? : (simplify single conditional)

const greeting = isBirthday ? "Happy birthday Mrs. Smith!" : "Good morning Mrs. Smith.";

// Other

let a = +prompt('a', '');
    switch (a) {
        case 0:
            alert(0);
            break;
        case 1:
            alert(1);
            break;
        case 2:
        case 3:
            alert('2,3');
        }

        let question = prompt("What does JavaScript mean?");
        if (question == "ECMAScript") {
            alert( "Right!" );
        } else {
            alert( "You dont know? \"ECMAScript\"!" );
        }

        let typeNumber = prompt("Type a number");
        if (typeNumber > 0) {
            alert( "1" );
        } else if (typeNumber < 0) {
            alert( "-1" );
        } else {
            alert( "0" );
        }
        
        let message = (login == 'Employee') ? 'Hello' :
            (login == 'Director') ? 'Greetings' :
            (login == '') ? 'No login' :
            '';




