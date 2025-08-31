
const numbers = [1,2,3,4,8,90,34,15,67,23,63,24,78,54,10,30,45,70,31,87,33,55,23];


// Function to add four to each element and return a new array
function addFour(arr) {
  return arr.map(num => num + 4);
}

const updatedNumbers = addFour(numbers);
console.log("Updated numbers:", updatedNumbers);

// Function to filter out odd numbers from an array and return a new array
function filterOdd(arr) {
  return arr.filter(num => num % 2 !== 0);
}

const oddNumbers = filterOdd(updatedNumbers);
console.log("Odd numbers:", oddNumbers);


// Function to sum all elements in an array and return the total
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

const sumOddNumbers = sumArray(oddNumbers);
console.log("Sum of odd numbers:", sumOddNumbers);