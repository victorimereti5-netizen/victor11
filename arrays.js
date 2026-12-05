const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

console.log("First number:", numbers[0]);
console.log("Last number:", numbers[numbers.length - 1]);

const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

numbers.push(55);

console.log(numbers);
console.log("First number:", numbers[0]);
console.log("Last number:", numbers[numbers.length - 1]);



const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

numbers.shift();

console.log(numbers);

const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

numbers.shift();    // removes 10
numbers.unshift(5); // adds 5 to the beginning

console.log(numbers);



const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

numbers.shift();    // removes 10
numbers.unshift(5); // adds 5 to the beginning

numbers.forEach(function (num) {
  console.log(num * 3);
});

const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

const doubled = numbers.map(num => num * 2);

console.log(doubled);


const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

const greaterThan25 = numbers.filter(num => num > 25);

console.log(greaterThan25);

const numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

const firstOver30 = numbers.find(num => num > 30);

console.log(firstOver30);