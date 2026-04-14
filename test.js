let str= "Coding is fun"
//extract the word "coding"
let slicer = str.split(" ")
console.log(slicer[0])
let word = str.slice(-3)
console.log(word)

let fun = str.substring(10,13)
console.log(fun) 
console.log(str.slice(7,9))

//challenge 2
const colors = "red,green, blue, yellow"
console.log(colors.split(",")[2])


// const url ="/api/v1/users"
// const slash = url.split("/")
// const vIndex = slash[2]
// console.log(slash)
// console.log(vIndex)