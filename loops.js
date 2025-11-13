let name = "Colin";
let greeting = "Hello, " + name + ".";
name = "James Bond";

function getLastItem(array) {
    // doing it right now, getting the last item
    return array[array.length - 1]
}

let instructors = [
    "Colin",
    "Kash",
    "Chett",
    "Greyson",
]

let colors = [
    "red",
    "blue",
    "green",
    "grey",
    "fuschia",
    "orange",
    "cyan",
    "magenta",
    "red",
    "blue",
    "green",
    "grey",
    "fuschia",
    "orange",
    "cyan",
    "magenta",
    "red",
    "blue",
    "green",
    "grey",
    "fuschia",
    "orange",
    "cyan",
    "magenta",
    "red",
    "blue",
    "green",
    "grey",
    "fuschia",
    "orange",
    "cyan",
    "magenta",
]

let lastInstructor = getLastItem(instructors);
let lastColor = getLastItem(colors);

// if statements, functions, and loops all have code blocks.
// An if runs its code block if its condition is true.
// A function runs its code block when asked.
// A loop repeats its code block as many times as we want.

// A loop has 3 parts:
// 1. The initialization. (Runs once before the loop starts.)
// 2. The condition. (Checked before each loop iteration. Stops the loop when it's false.) "Run as long as the condition is true."
// 3. The change statement. (Runs AFTER each iteration.)
for (let i = 0; i < instructors.length; i = i + 1) {
    let currentInstructor = instructors[i];
    console.log(i + 1 + ". " + currentInstructor)
}

// backwards version
for (let i = instructors.length - 1; i >= 0; i = i - 1) {
    let currentColor = instructors[i];
    console.log(i + 1 + ". " + currentColor);
}

// Forwards:
// 1. Start at 0.
// 2. Go up by 1 each time.
// 3. Stop after the last index.

// Making it go backwards:
// 1. Start at the last index.
// 2. Go down by 1 each time.
// 3. Stop after the first index.

console.log("code after the loop")