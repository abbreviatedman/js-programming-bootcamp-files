let todos = [
    "Walk the dog", // 0
    "Wash the dishes", // 1
    "Fix the washer", // 2
    "Do my taxes", // 3
]

// Add the given item to the end of the array.
todos.push("code moar"); // -> returns the new length
// Add the given item to the start of the array.
todos.unshift("pick up milk right after work"); // -> returns the new length

// Remove the item from the end of the array.
let removedItem = todos.pop(); // returns the removed item

// Remove the item from the start of the array
todos.shift(); // returns the removed item

// change one item on the list
todos[3] = "buy soap"
// totally erasing the list, creating a new one
// todos = []

// todos -> ["Walk the dog", "Wash the dishes", "other stuff"]

// This is actually VERY different from numbers and strings and booleans.

let x = 5;
let y = x;
// x --> 5
// y ----^
x = 10;
// x ----> 10
// y --> 5

let newTodos = todos;
// todos ----> ["a bunch of todos", "some more todos"]
// newTodos ---^
// If we do the below line, todos points at a new list, newTodos still points at the old one
// todos = ["get my zipper fixed", "buy an amazing board game"]
// todos ----> ["get my zipper fixed", "buy an amazing board game"]
// newTodos ---> ["a bunch of todos", "some more todos"]

// but we're not doing that, so this is what we have:
// todos ----> ["a bunch of todos", "some more todos"]
// newTodos ---^

newTodos.push("buy taco seasonings")
todos.shift();

// TLDR - be careful when copying arrays--you might not be copying them, just creating another variable that references it


// Other array methods, briefly:
todos.reverse()
todos.sort()
// true or false: the array includes that (exact!) value
didIAddTacos = todos.includes("buy taco seasonings")
if (todos.includes("buy taco seasonings")) {
    console.log("Good job, Taco Tuesday is coming up.")
}

// Give me a copy of part of the array, from index 0 up to BUT NOT INCLUDING 2
firstItems = todos.slice(1, 3)