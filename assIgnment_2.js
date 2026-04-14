//Question 1
const numbers= [2,4,6,8,10]
numbers.forEach(num =>console.log(num*2))
//Question2
const names = ["Esther", "John", "Ada", "Mike"]
names.forEach(name => console.log("Hello " + name))

//Question3
const number = [1, 2, 3, 4, 5]
const squaredNumber = number.map(num => num * num)
console.log(squaredNumber)

//Question4
const prices =[100,200,300]
const discountedPrices = prices.map(price => price * 0.9)
console.log(discountedPrices)

//Questions5
const digits =[5, 12, 8, 20, 3]
const filteredDigits = digits.filter(num => num > 10)
console.log(filteredDigits) 

//Question 6
const ages= [15,22,17,30,18]
const adults = ages.filter(age => age >= 18)
console.log(adults)

//Question7
const numbers1 = [10, 15,20, 25, 30]
let greaterNumbers = numbers1.filter(num=>{
    return num > 20
})
console.log(greaterNumbers)
let remainingNumbers = greaterNumbers.map(num =>{
    return num*2
})
console.log(remainingNumbers)

