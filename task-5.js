const original = [1, 2, 3];

// Create a shallow copy using the spread operator
const copy = [...original];

// Change the first element of the copied array
copy[0] = 99;

console.log("Original:", original);
console.log("Copy:", copy);
