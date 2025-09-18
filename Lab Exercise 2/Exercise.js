//Exercise 1:
// Rewrite the following code block using ES6 syntax, ie. const, let, arrow function, template literals
//and for..of

const gretter = (myArray, counter) => {
  const greetText = "Hello";

  for (const name of myArray) {
    console.log(`${greetText} ${name}`);
  }
};

gretter(["Randy Savage", "Ric Flair", "Hulk Hogan"], 3);

//Exercise 2:
//Using destructuring assignment syntax and the spread operator, write a function will capitalize the
//first letter of a string.
const capitalize = (str) => {
  let [first, ...rest] = str;
  return first.toUpperCase() + rest.join('');
};

console.log(capitalize('fooBar')); // Foobar
console.log(capitalize('nodeJs')); // Nodejs


//Exercise 3:
// Using array.proto.map create function to use the capitalize method in Exercise 2 to upper case
//the first character of each Color in the following array..
// Capitalize function
const colors = ['red', 'green', 'blue'];

const capitalizedColors = colors.map(color => capitalize(color));

console.log(capitalizedColors); 
// Output: ['Red', 'Green', 'Blue']

//Exercise 4:
//Using array.proto.filter create a function that will filter out all the values of the array that are less
//than twenty.
const values = [1, 60, 34, 30, 20, 5];

const filterLessThan20 = values.filter(num => num < 20);

console.log(filterLessThan20); 
// Output: [1, 5]

//Exercise 5:
//Using array.proto.reduce create calculate the sum and product of a given array.
const array = [1, 2, 3, 4];

const calculateSum = array.reduce((sum, num) => sum + num, 0);
const calculateProduct = array.reduce((product, num) => product * num, 1);

console.log(calculateSum);     // 10
console.log(calculateProduct); // 24

//Exercise 6:
// Using ES6 syntax for class and subclass using extends to create a Sedan subclass which derives
//from Car Class. The parameters for the Car class is the model and year. The parameters for the
//subclass is the model, year and balance.
//Use the super key word in the Sedan subclass to set the model and name in base Car
//constructor.
// Base class
class Car {
  constructor(model, year) {
    this.model = model;
    this.year = year;
  }

  details() {
    return `Model: ${this.model} Engine ${this.year}`;
  }
}

// Subclass
class Sedan extends Car {
  constructor(model, year, balance) {
    super(model, year);  // call parent constructor
    this.balance = balance;
  }

  info() {
    return `${this.model} has a balance of $${this.balance}.00`;
  }
}

// Testing
const car2 = new Car('Pontiac Firebird', 1976);
console.log(car2.details()); 
// Model: Pontiac Firebird Engine 1976

const sedan = new Sedan('Volvo SD', 2018, 30000);
console.log(sedan.info());   
// Volvo SD has a balance of $30000.00

