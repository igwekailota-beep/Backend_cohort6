const { includes } = require("lodash")

//length of a string
let stringText = "This is a class on string methods"
console.log(stringText.length) 



let capitalLetter = stringText.toUpperCase()
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)

let str = "  Hello World!   "
let trimmedStr = str.trim()
let frontTrimmedStr = str.trimStart()
let endTrimmedStr = str.trimEnd()
console.log(trimmedStr) // Output: "Hello World!"
console.log(frontTrimmedStr) // Output: "Hello World!   "
console.log(endTrimmedStr) // Output: "  Hello World!"
let signupName = " Esther"
let signinName = "Esther"
if (signupName.trim() === signinName) {
    console.log("Welcome back, Esther!")
}else{
    console.log("Invalid credentials.")
}

//indexOf returns an integer type and includes returns a boolean type
//includes returns a boolean value of true or false
let user_email = "kailotachukwu@gmail.com"

console.log(user_email.indexOf("@")) // Output: 16
if (user_email.indexOf("@") != -1) {
    console.log("Valid email address.")
}else {
    console.log("Invalid email address")
}


let email_contains_at = user_email.includes("@") 
console.log(email_contains_at) 



//startsWith and endsWith
let userName = "techCrush Esther 6"
let starts = userName.startsWith("techCrush") //return data type boolean
console.log(starts)

let ends = userName.endsWith("6") //return data type boolean
console.log(ends)