// A function is a reusable block of code designed to perform a particular task.

// Instead of writing the same code multiple times, we write it once inside a function and call it whenever required.
// 
function greet(){
    return "hello yashwanth, don't loose your hope and don't pause your learning"
}
let bro=greet()
console.log(bro)

// function	- Keyword to declare a function
// greet	Function name
// ()	Parameters go here


// types of functions
// 1.Named functions or function declaation
    // This is the traditional way of creating a function.

function add(a, b) {
    return a + b;
}

let result = add(10, 20);

console.log(result);

// 2.function expression
// We can also assign a function to a variable.

const addition=function(a,b){
    return a+b
}
console.log(add(10,20))

// 3. Anonymous Functions

// **************************************************************************
    // Important placement point: Hoisting
// Function declarations are hoisted, meaning you can call them before their declaration.

console.log(wish())

function wish(){
    return  "Hi bro best luck for  your js learning"
}
// see this named functions are can be hoisted means we can call them before declaration//

// **************************************************************
// But function expressions assigned to const cannot be called before initialization
// yash()

// const yash=function(){
//     console.log("Yash")
// };
// reference error bro

// ****************************************************************

// Anonymous Function
// A function without a name is called an anonymous function.
// const greet = function() {
    // console.log("Hello Bro!");
// };

// greet();
// 

// It is commonly used in callbacks and function expressions.