// An array is an ordered collection of values.
// Why use an array? When you have a number of related values.
let people = [
    "Abigail",
    "Aleksandro",
    "Bernard",
    "Brady" + " Candell",
    "Brenden",
    "Not really a person, but: " + greetInstructor("Greyson"),
];

// You also can't throw sentences into your sentences where a noun should go.
// This works:
// "I went to the store, the bank, and the supermarket yesterday."
// vs:
// "I went to the store, the hey there's a squirrel!, and the supermarket yesterday."
// The noun in a sentence can be something that becomes a noun, that's okay!
// "I went to the store, that one bank you hate, and the supermarket yesterday."

let person1 = "Abigail";
let person2 = "Aleksandro";
let morePeople = ["Colin", person1, person2];
// .push is a function on every array
// a function that belongs to a datatype is called a "method"
people.push("Brennon");

// Arrays can contain the VALUES from a variable, but they don't contain a live-updating copy of a variable--just the value the variable had AT THE TIME.
person1 = "Colin Again";
console.log(morePeople)
// Doesn't change the value in morePeople!

let x = 3;
let y = x + 2;
x = 10;

// We don't need to reassign an array.
// Because an array can change and still be the same array.
// people = people + "Brennon"

// The Off By One Error - usually happens because you forgot that it's 0-based counting
// The "Joke" is:
// The 3 hardest things in programming are:
// 1. Naming variables.
// 2. Off by one errors.


// JS Statements Vs. Expressions

// Statements are like sentences.
// They typically change something.
let instructor = "Colin";
instructor = "Greyson";

// An if is a statement with a code block (which can contain other statements).
if (instructor === "Greyson") {
    console.log("Yay!");
}

// A function is technically an expression.
function greetInstructor(newInstructor) {
    let message = "Hello, " + newInstructor + "! We're happy to have you.";

    console.log("I'm in a function!");

    // A return is also a statement.
    return message;
}

// An expression is either a value or a set of operations that become a value.

x = 5; // 5 is an expression
x = 5 + 3; // 5, 3, AND 5 + 3 are expressions

// An expression does nothing on its own except become values.
10 * 3;
"Hello"
"Hello" + ", Greyson!"
greetInstructor("Greyson")

// Statements can use expressions to make changes.
let classMessage = greetInstructor("Greyson");