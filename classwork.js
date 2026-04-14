//question 1: using the map method, create a new array where each number is doubled
const numbers = [1, 2, 3, 4, 5];
const doubledNumbers = numbers.map(num => {
    return num * 2
});
console.log(doubledNumbers);

//question 2
const scores =[250, 300, 200, 400, 100, 350]
const mappedScores = scores.map(score => {
    return score >=250
});
console.log(mappedScores);
