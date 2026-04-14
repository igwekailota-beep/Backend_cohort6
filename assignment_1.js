// //Substring & Slice
const str= "Nigeria is awesome"
console.log(str.substring(0,7))
console.log(str.slice(11,18))
console.log(str.slice(8,10))

//Split
const names= "John, Jane, Doe"
commaSplit = names.split(",")
console.log(commaSplit)
console.log(commaSplit.join(" "))

const path= "/user/home/docs"
slashSplit = path.split("/")
console.log(slashSplit)
console.log(slashSplit[2])

//Mix
const email= "user@example.com"
console.log(email.split("@")[0])
console.log(email.endsWith(".com"))
console.log(email.replace("@","AT"))