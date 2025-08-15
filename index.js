// function namaste(name) {
//     console.log("Namaste, " + name);
// }
// var b = "Nikita";
// namaste("Venkatesh");
// namaste(b);


// // Create a function that returns the square of the number passed as a parameter.
// function square(x) {
//     let result = x * x;
//     return result;
// }

// let a = 10;
// let value = square(a);

// console.log("Square of " + a + " is " + value);

// //Create a function which accept the age and return whether he is eligible for vote

// let age = 18;

// function vote(num) {
//     if (num >= 18) {
//         console.log("You can vote");
//     }
//     else {
//         console.log("You are not eligible");
//     }
// }

// vote(age);


// Create a function to check if a number is Even or odd

function isEvenOdd(num) {
    let rem = num % 2;

    if (rem == 0) {
        console.log("Even Number")
    }
    else
        console.log("odd Number");
}

isEvenOdd(9);