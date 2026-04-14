// let obj = {
//     name: "Esther",
//     age: 25,
//     profession: "Developer",
// }
// let student = {
//     name: "Ngozi Adeyemi",
//     age: 21,
//     department: "Computer Science",
//     isEnrolled: true
// };
// console.log(student.name)
// console.log(student["age"])

// let employee = {
//     name: "Tunde Balogun",
//     role: "Frontend Developer",
//     salary: 450000,
//     city: "Lagos"
// };
// let newName = employee.name
// let newRole = employee.role
// const { name, salary } = employee
// console.log(name)
// console.log(salary)

// let courses ={
//     CSC401: "Data Structures",
//     CSC402: "Algorithms",
//     CSC403: "Operating Systems",        
// }
// let {CSC401: CSC400} = courses
// console.log(CSC400)

// let person = {
//     name: "Amina",
//     opay: "True"
// }
// console.log(person)

// let {name: myName, opay: palmpay} = person
// console.log(palmpay)
// console.log(myName)

// let profile ={name: "Ada", age: 22}

// //copy and add new properties
// let updatedProfile = {
//     ...profile,
//     city: "Abuja"
// };

// console.log(updatedProfile)

const user ={
    name: "Esther",
    password: "12345",
    isFemale: true,
    city: "Lagos",
    age: 25
}

//for in - refers to the key
//for of - refers to the value

for (let key in user){
console.log("These are the keys: " + key)
console.log("These are the values: " + user[key])
}
console.log(Object.keys(user))//returns an array of keys
console.log(Object.values(user))//returns an array of values
console.log(Object.entries(user))//returns an array of key-value pairs

