// let item1 = "milk"
// let item2 = "milo"
// let item3= "rice"

// let items = ["milk", "milo", "rice", 1, 2, 4, true]

// console.log(items[0]) 
// console.log(items.length)

// //forEach
// let fruits =["apple", "banana", "orange","grape", "mango"]
// let names =["esther","john", "doe", "jane", "smith"]

// names.forEach(function(name){
//     console.log("TECH_CRUSH_2026_COHORT_6 " + name)//named function
// })

// fruits.forEach(function(fruit){
//     console.log("I like to eat "+ fruit)
// })

// //map methods 
// let scores= [90,80,70,60,50]
// let newScores = scores.map(score =>{
//     return score +5
// })
// console.log(newScores)


// let students = ["esther", "john", "doe", "jane", "smith"]
// let nameTag = students.map(tag=>{
//     return "TECH_CRUSH_2026_COHORT_6" + tag
// })
// console.log(nameTag)
// // either we use function(x) or x=>


// for (let x =0; x< students.length; x++){
//     console.log("TECH_CRUSH_COHORT_6 "+ students[x])
// }

// let jambScores = [200, 250, 150, 300, 180, 350, 290, 400]
// let passed = jambScores.filter(score => {
//     return score >= 200
// })
// console.log(passed)

let studentDict = [
    {name: "Amara", score: 45},
    {name: "Biodun", score:75},
    {name: "Cythnia", score: 90}
];

//find first student who scored above 70
let topStudent = studentDict.find(student => student.name === "Amara")
console.log(topStudent)

const studentNames = ["john", "doe", "jane", "smith"]
const found = studentNames.find(name => name === "John".toLowerCase())
console.log(found)

//reduce method
let cartPrices = [1500, 800, 2200, 450, 1000]
let totalPrice = cartPrices.reduce(function(accumulator, currentPrice){
    return accumulator - currentPrice
}, 0);  //accumulator, current value, initial value

console.log(totalPrice)

// Arrow function version
let total = cartPrices.reduce((accumulator, currentPrice) =>{
    return accumulator - currentPrice, 0
})
console.log(total)

//push, pop, shift, unshift

// let colors = ["red", "blue", "green"]

// let newLength1 = colors.push("yellow") //adds to the end of the array
// console.log(colors)
// console.log(newLength1)

// let lastColor = colors.pop() //removes the last element of the array
// console.log(lastColor)
// console.log(colors)

// let firstColor = colors.shift() //removes the first element of the array
// console.log(firstColor);
// console.log(colors);

// let newLength2 = colors.unshift("purple") //adds to the beginning of the array
// console.log(newLength2)
// console.log(colors)

//pop and shift both return the removed element, while push and unshift return the new length of the array.
// The return type for push and shift is the new length of the array
//   while for pop and shift, it is the removed element.