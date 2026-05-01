console.log("Learning core javascript concepts");
const users = ["Alice", "Bob", "Charlie"];

users.map((user) => {
  console.log('hello ->'+user);
});

const add = (a, b) => {
    console.log('a -> ' + a);
    console.log('b -> ' + b);
  return a + b;
}
console.log('addition -> ' + add(5, 10));

const user = {
  name: "Alice",
  age: 30
};
console.log('user -> ' + user.name + ', age -> ' + user.age);

user.name = "Bob";
console.log('updated user -> ' + user.name + ', age -> ' + user.age);

const numbers = [1, 2, 3, 4, 5];

// map
const doubledNumbers = numbers.map(num => num * 2);
console.log("doubled numbers ->", doubledNumbers);

// filter
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("even numbers ->", evenNumbers);

// forEach
console.log("printing all numbers:");
numbers.forEach(num => console.log(num));

// even/odd check
numbers.forEach(num => {
  console.log(num % 2 === 0 ? "even -> " + num : "odd -> " + num);
});

console.log("Learning the spread operator");
const evenNumber2 = [...evenNumbers,12,14,16];
console.log("new list of even numbers ->", evenNumber2);
setTimeout(() => {
  console.log("This will be printed after 6 seconds");
}, 6000);

console.log("Starting the loop to print counter values with delay");
// for(var counter = 1; counter <= 5; counter++) {
//   setTimeout(() => {
//     console.log('Counter value -> ' + counter);
//   }, counter * 1000);
// }
console.log("fixing the loop issue with let");
for(let counter = 1; counter <= 5; counter++) {
  setTimeout(() => {
    console.log('Counter value -> ' + counter);
  }, counter * 1000);
}