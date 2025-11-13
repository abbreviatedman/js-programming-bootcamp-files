// A function is a recipe, a set of instructions for accomplishing a task.
// A recipe is not a cake. A function definition is not automatically executed.


// One advantage of functions is being able to split up our code.

// We're going to ask them for temp and scale.
// And call the right function based on that scale.

console.log("Welcome to the temperature converter!");

// Take temperature as user input and current scale (fahrenheit or celsius).
// Print out the equivalent in the other scale as output.

// UI
// bonus: allow users to type "32f" or "26c"
let temp = prompt("What is the temperature in degrees?");
let scale = prompt("What scale is it? (f/c)")

// logic
function convertToF(degreesCelsius) {
    let degreesFahrenheit = degreesCelsius * 9 / 5 + 32;
    
    return degreesFahrenheit;
}


function convertToC(degreesFahrenheit) {
    let degreesCelsius = (degreesFahrenheit - 32) * 5 / 9;
    
    return degreesCelsius;
}

// UI
let answer;
let oldScale;
let newScale;

if (scale === "c") {
    answer = convertToF(temp);
    oldScale = "Celsius";
    newScale = "Fahrenheit";
} else {
    answer = convertToC(temp);
    oldScale = "Fahrenheit";
    newScale = "Celsius";
}

// concatenation version:
// console.log(temp + " degrees " + oldScale + " is " + answer + " degrees " + newScale + ".");
// interpolation version:
console.log(`${temp} degrees ${oldScale} is ${answer} degrees ${newScale}.`)