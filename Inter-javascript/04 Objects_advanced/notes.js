/* Objects as a design pattern */

// instead of...
const playerOneName = "tim";
const playerTwoName = "jenn";
const playerOneMarker = "X";
const playerTwoMarker = "O";

// do...
const playerOne = {
  name: "tim",
  marker: "X"
};
const playerTwo = {
  name: "jenn",
  marker: "O"
};

/* Object constructors - duplicating objects */

// create an object constructor
function Player(name, marker) {
    this.name = name;
    this.marker = marker;
    this.sayName = function() {
        return this.name;
    }
}

// create objects
const player1 = new Player("steve", "X");
const player2 = new Player("kaito", "Y");

// call it
console.log(player1.name);  // "steve"
player1.sayName();  // "steve"

/* Prototypes */
// all objects have access to the prototype's properties 
// use prototypes when the property will be called a lot, as it uses less memory 

// check the prototype

    // what prototype object do instances of Hero use?
    console.log(Hero.prototype);
    // what is the prototype of the Hero function?
    console.log(Object.getPrototypeOf(Hero));
    // what is the prototypal connection between hero1 and Hero? 
    console.log(Object.getPrototypeOf(hero1) === Hero.prototype);

// create properties on the prototype 
Player.prototype.sayHello = function() {
    console.log("Hello, I'm a player!");
}

// call it
player1.sayHello();
player2.sayHello();

// combine prototypes to share their inheritance with one another 
Object.setPrototypeOf(Player.prototype, Person.prototype);
Object.getPrototypeOf(Player.prototype);  // returns Person.prototype 
// OR
// combine objects to share inheritance
Object.setPrototypeOf(object1, object2);


