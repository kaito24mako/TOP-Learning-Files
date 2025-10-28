//// mdn exercises

let band = {
    name: "Eminem",
    nationality: "America",
    genre: "Rap",
    members: "Eminem",
    formed: "1997",
    split: false,
    albums: [
        {
            name: "The Marshal Mathers LP",
            released: "2000",
        },
        {
            name: "The Eminem Show",
            released: "2002",
        },
        {
            name: "Recovery",
            released: "2010",
        }
    ]
}
let bandInfo = `My favorite band is ${band.name}. They are from ${band.nationality} 
and have been active for ${2025 - band.formed} years. Their first album was titled
${band.albums[0].name} which released in the year ${band.albums[0].released}.`;

console.log(bandInfo);

//
 
const cat = {
  name: "Bertie",
  breed: "Cymric",
  color: "white",
};

const cat2 = {
    name: "Elmo",
    breed: "Street Cat",
    color: "orange",
}

function catGreeting(obj) {
    this.name = obj.name;
    this.breed = obj.breed;
    this.greeting = function() {
        console.log(`Hello, said ${this.name} the ${this.breed}.`);
    }
}

const bertie = new catGreeting(cat);
bertie.greeting();

const elmo = new catGreeting(cat2);
elmo.greeting();


class catObject {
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

