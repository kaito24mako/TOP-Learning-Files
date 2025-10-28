/* ==== Basics ==== */

/* Define an object */
const dog = {
    name: "Rex",
    breed: "Labrador",
    bark() {
        console.log(`${this.name} says: Woof!`);
    },
    address: {
        city: "Melbourne",
        postcode: 3006
    }
}

/* Get information out of an object */
dog.name
dog[bark]

/* Add new property */
dog.color = "Brown"

/* Remove property */
delete dog.color

/* Find a property */
console.log("name" in dog)

/* Find the number of properties */
function countProperties(obj) {
    return Object.keys(obj).length;
}

/* Add new method */
dog.describe = function() {
    console.log(`${this.name} is a ${this.breed}`)
}

/* Create copy of an object */
function updateObject (obj, newName) {
    const objectCopy = {...obj};
    objectCopy.name = newName;
    return objectCopy;
}

/* Working with nested objects */
dog.address.city 
dog.address.country = "Australia"

/* Loop through keys and values */
for (let key in dog) {
    console.log(`The dog's ${key} is ${dog[key]}`)
}
