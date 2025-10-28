let user = {
    name: "Kaito",
    age: 25,
}
user.height = 191; 
console.log(user);

// let key = prompt("What do you want to know about the user?");
// alert(user[key]);

console.log("height" in user);

for (let key in user) {
    alert(key);
    alert(user[key]);
}

///
let user = {};
user = {
  name: "John",
  surname: "Smith",
}
user.name = "Pete";
delete user.name;
console.log(user);

/// What's the sum of all salaries?
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
let sum = 0;
for (let key in salaries) {
    sum += salaries[key];
 }
alert(sum);

// Multiply only the numeric values by 2
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

function multiplyKey(obj) {
  for (let key in obj) {
    if(typeof obj[key] === "number") {
      obj[key] *= 2;
    }
  }
}
multiplyKey(menu);
console.log(menu);  

/// mdn guide
const person = {  // can console.log all keys to get the values!
  name: {
    first: "Bob",
    last: "Smith",
  },
  age: 32,
  bio() {
    console.log(`${this.name.first} ${this.name.last} is ${this.age} years old.`);
  },
  introduceSelf() {
    console.log(`Hi! I'm ${this.name[0]}.`);  // "this" refers to the current object 
  },
};

const myDataName = "height";  // creating new key:value property
const myDataValue = "1.75cm";
person[myDataName] = myDataValue;  

class catObject {     //// constructor - create a single class object that can take in multiple objects
    constructor(name, breed, color) {
        this.name = name;
        this.breed = breed;
        this.color = color;
    }
    greeting() {
        console.log(`Hello, said ${this.name} the ${this.breed}.`)
    }
}

const cat = new catObject("Bertie", "Cymric", "white");    
const cat2 = new catObject("Elmo", "Street Cat", "orange");

cat.greeting();
cat2.greeting();
