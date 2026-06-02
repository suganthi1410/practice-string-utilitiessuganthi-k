/*Part 1: Initial Setup
1. Create a new project folder named string-utilities.
2. Inside the folder, create the following files:
○ stringUtils.js: This will be the custom module.
○ app.js: This will be the main file where the module is tested.
Part 2: Practicing String Utilities
1. Create the stringUtils.js Module:
○ Define and export the following functions:
■ capitalize(str): Converts the first letter of a string to
uppercase.
■ reverse(str): Reverses the characters in a string.
■ contains(str, substr): Checks if a substring exists within a
string and returns true or false.
2. Test the Module in app.js:
○ Import the stringUtils.js module into app.js.
○ Test each function with different string inputs and log the results to
the console.
3. Ensure Reusability:
○ Design the module functions to handle edge cases, such as empty
strings or undefined inputs.
*/

//Custom module
//creating the function
//uppercase

function capitalize(str) {
    if (!str || typeof str !== "string" || str == "") {
        return "Enter valid input"
    }
    return str.charAt(0).toUpperCase() + str.slice(1);
}
//console.log(capitalize("anjana"));
//console.log(capitalize(236));
//console.log(capitalize(""));

//Reverses the characters in a string.

function reverse(str) {
    if (!str || typeof str !== "string" || str == "") {
        return "Enter valid input"
    }
    return str.split('').reverse().join('');
}
//console.log(reverse("sugi"));
//console.log(reverse(""));
//console.log(reverse(789));

//Checks if a substring exists within a string and returns true or false.

function contains(str, subStr) {
    if (!str || typeof str !== "string" || str == "") {
        return "Enter valid string"

    }
     if (!subStr || typeof subStr !== "string" || subStr == "" ) {
                return "Enter valid substring"
     }

return str.includes(subStr);
}
/*
console.log(contains("javascript","ript"));
console.log(contains("JAVASCRIPT","ript"));
console.log(contains("javascript","abcd"));
console.log(contains("javascript",21));
*/

//Exporting
module.exports = {
    capitalize,reverse,contains
};


