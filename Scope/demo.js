// code explaining the different types of scopes in JavaScript

// Global Scope
var globalVariable = "I am a global variable";  
function globalScopeExample() {
    console.log(globalVariable); // Accessible here
}       
globalScopeExample(); // Output: I am a global variable
console.log(globalVariable); // Accessible here as well

// Function Scope
function functionScopeExample() {
    var functionVariable = "I am a function variable";  
    console.log(functionVariable); // Accessible here
}
functionScopeExample(); // Output: I am a function variable
// console.log(functionVariable); // Uncaught ReferenceError: functionVariable is not defined   

// Block Scope (introduced in ES6 with let and const)
if (true) {
    let blockVariable = "I am a block variable";  
    console.log(blockVariable); // Accessible here
}
// console.log(blockVariable); // Uncaught ReferenceError: blockVariable is not defined

// Lexical Scope
function outerFunction() {
    var outerVariable = "I am an outer variable";
    function innerFunction() {
        console.log(outerVariable); // Accessible here due to lexical scope
    }   
    innerFunction(); // Output: I am an outer variable
}   
outerFunction();
// console.log(outerVariable); // Uncaught ReferenceError: outerVariable is not defined

