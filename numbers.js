let numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];

// 1. First and last
console.log("First number:", numbers[0]);
console.log("Last number:", numbers[numbers.length - 1]);

// 2. Add 55 to the end
numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
numbers.push(55);
console.log(numbers);
console.log("First number:", numbers[0]);
console.log("Last number:", numbers[numbers.length - 1]);

// 3. Remove the first number
numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
numbers.shift();
console.log(numbers);

// 4. Remove 10, add 5 to the beginning
numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
numbers.shift();
numbers.unshift(5);
console.log(numbers);

// 5. forEach: print every number times 3
numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
numbers.shift();
numbers.unshift(5);
numbers.forEach(function (num) {
  console.log(num * 3);
});

// 6. map: multiply by 2
numbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
const doubled = numbers.map(num => num * 2);
console.log(doubled);

// 7. filter: greater than 25
const greaterThan25 = numbers.filter(num => num > 25);
console.log(greaterThan25);

// 8. find: first number greater than 30
const firstOver30 = numbers.find(num => num > 30);
console.log(firstOver30);