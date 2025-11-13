// We'll ask them whether it's cloudy.
// They'll answer "y" or "n".
// Then we'll ask them for the temperature. 
// they might type in 75 or 50 or 30 or whatever
// Then we'll tell them what clothing to wear for that temperature.
// And whether to wear sunglasses.
// Maybe if it's hot and sunny we suggest the beach!

// console.log takes a value in code and prints it out for the user
// input takes a value from the user and puts it in your code
let cloudyness = prompt("Is it cloudy today? (y/n)");
// if it's sunny, tell them to wear sunglasses
if (cloudyness === "n" || cloudyness === "no") {
    console.log("Wear your sunglasses today!");
}

let temp = prompt("What temperature is it outside?");

// have to check temp again, but more readable than a nested if
if (temp > 80 && cloudyness === "n") {
    console.log("Consider going to the beach!")
}

if (temp > 80) {
    console.log("It's hot out there! Wear a t-shirt.");
} else if (temp > 60) { // followup question to a no from the previous q
    console.log("It's warm out there. Maybe a t-shirt and a hoodie just in case!")
} else if (temp > 40) {
    console.log("Wear a hoodie and maybe a coat.")
} else {
    console.log("Wear gloves and a hat out there!")
}