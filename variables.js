// Save the value 3 in memory, and create a reference to that memory called "x".
let x = 3;
// x --> 3
let y = 5;
// y --> 5
// point x to 10 (reassign it)
x = 10;
// x --v 3
//    10

x = y;
// x ----v 10
// y --> 5


y = 20;
// x --> 5
// y ----> 20
x = y + 5;

y = 10;
// y --> 10
// x --> 25

let c = 3;
let d = 5;
c = d + 1;
// c -> 6
// d -> 5
d = 10;
// c -> 6
// d -> 10
c = c * d; // c -> 60
c = c + 1; // c -> 61

let age = 45;
age = age + 1;
// or:
age += 1;
// or:
age++;
let hitPoints = 10;
hitPoints = hitPoints - 2;
age = age * 2;
age *= 2;

let greeting = "Hello";
let regularGreeting = greeting + ".";
greeting = "Hi";
// greeting -> "Hi"
let yelledGreeting = greeting + "!";
// yelledGreeting -> "Hi!"
let surprisedGreeting = "Oh! " + regularGreeting;
// surprisedGreeting -> "Oh! Hello."

// OPTIONS FOR AN APP
// 1. guess the secret number
// 2. weather report
// 3. ride share split calculator