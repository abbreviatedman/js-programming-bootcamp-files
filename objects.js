// An object is made up of key-value pairs. A pair of items that are:
// a key: a category or type of characteristic
// a value: the value for that key
// We typically with an object are talking about ONE thing. (A car, a user, a todo item, a movie, whatever.)
// The key-value pairs are attributes/characteristics/facts about that one thing.

let instructor = {
    name: "Colin",
    age: 45,
    isHandsome: true,
    yearsAtNoble: 2,
    address: {
        streetNumber: "5",
        street: "Main Street",
        zip: "01230",
    },
}

// How would we represent this as a string or number or anything else?
// let instructor = "Colin/45/true/2"

let instructor2 = {
    name: "Greyson",
    age: 28,
    isHandsome: true,
    yearsAtNoble: 1,
}

let instructor3 = {
    name: "Dan Rodney",
    age: Infinity,
    yearsAtNoble: 25,
}

// The shape of the world: arrays of objects
let instructors = [instructor, instructor2, instructor3];

// The Magicians Data:
let episode = {
    code: "S1.E1",
    title: "Unauthorized Magic",
    airDate: "Wed, Dec 16, 2015",
    description: "A smart, geeky and socially awkward young man is amazed to realize that the Magic he's so passionate about is actually real, when he's unexpectedly invited to attend a college of magic in New York.",
    rating: 7.7,
    ratingCount: 1900,
}

// accessing properties of an object:
console.log(instructor2.yearsAtNoble);

// Changing a property of an object.
// instructor2.yearsAtNoble = 2;

// Add a property to an object.
instructor.specialty = "Python"; // adds a new property
instructor.specialty = "Everything"; // changes an existing property

instructor2.classes = ["JS Programming Bootcamp", "Node", "React"];

// accessing nested objects:
console.log(instructor.address.street);

// Write a function that can give you the name of the instructor who's been here longest.

// Our function will take an array of objects as a parameter.
// It will return a string (the name of the most veteran instructor).

function getMostSeniorInstructor(instructorList) {
    let mostSeniorInstructor = undefined;
    let highestYearsSoFar = 0;
    // loop through our instructorList
        // if we see one with a higher yearsAtNoble than our highest so far,
            // we make that our new mostSeniorInstructor
            // we make their yearsAtNoble the new highestYearsSoFar
    for (let i = 0; i < instructorList.length; i = i + 1) {
        let current = instructorList[i];
        if (current.yearsAtNoble > highestYearsSoFar) {
            mostSeniorInstructor = current;
            highestYearsSoFar = current.yearsAtNoble;
        }
    }

    return mostSeniorInstructor.name;
}

let kingInstructor = getMostSeniorInstructor(instructors);