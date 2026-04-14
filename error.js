let add = (5+3)
console.log(add)

//syntax error - missing parenthesis
//reference error - variable not defined
//type error - trying to perform an operation on a data type that does not support it

function undefinedFunction(){
    console.log("This function is not defined")
}

try{
    let result = 10 / 0
    console.log(result) 
    undefinedFunction(); //This will cause an error!
    console.log("This line will not run") //this line will not run
} catch (error) {
    console.log("An error occurred: " + error.name, error.message)
}
console.log("This line will run after the try-catch block")
console.log("The program continues to run smoothly") 

try{
    let age = 25
    console.log(age.length())
}
catch(error){
    console.log("An error occurred: " + error.name, error.message)
}