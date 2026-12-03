// ARROW FUNCTIONS
// This is particularly important for React and modern JavaScript.
// Arrow functions were introduced in ES6 (ECMAScript 2015).
// Traditional function:
function add(a, b) {
    return a + b;
}
// ******************************************************************************
// ***************************************************************************
// Arrow function:

// Arrow function syntax:
const functionName = (parameters) => {
    // Function body
};

const add =(a,b)=>{
    return a+b;
};
console.log(add(10,20))
// const add: Variable holding the function.
// (a, b): Parameters.
// =>: Arrow operator.
// {}: Function body.
// return: Returns the result.



//Different ways to write arrow functions

// Mulytiple ways of the 
// 
// Single parameter

// Parentheses are optional for a single parameter.
const square = num => {
    return num * num;
};

console.log(square(5));

// 3. No parameters

// Empty parentheses are required.
const greet = () => {
    console.log("Hello!");
};

greet();


