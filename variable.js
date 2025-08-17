const accId = 12345
let accemail = "prac@gmail.com"
var accpassword = "123"
acccity = "jaipur"

// accId = 2 // not allowed
{
    // scope  intial state m javascript scope k name sa kaam nhi karti thi
} 

/*
prefer not to use var beacuse of issue block scope and function scope
*/

accemail = "aa@gmail.com"
accpassword = "234"
acccity = "Jodhpur"

console.log(accemail);
console.table([accId,accemail,accpassword,acccity])

// var variables are function-scoped or globally-scoped. This means they are accessible throughout the function they are declared in, or globally if declared outside any function.
// let variables are block-scoped. This means they are only accessible within the block (e.g., if statement, for loop, or simply curly braces {}) where they are declared.
// const variables are block-scoped, similar to let