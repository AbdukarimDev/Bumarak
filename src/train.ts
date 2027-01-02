function calculate(str: string): number {
  const numbers = str.split("+");

  return Number(numbers[0]) + Number(numbers[1]);
}

console.log(calculate("1 + 3"));
console.log(calculate("10 + 20"));

// function hasProperty(obj: object, key: string): boolean {
//   return Object.prototype.hasOwnProperty.call(obj, key);
// }

// console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
// // true

// console.log(hasProperty({ name: "BMW", model: "M3" }, "color"));
// false

/* 
  Traditional FD => BSSR (Admin) => EJS
  Modern FD => SPA (Users' application) => REACT
*/

/* Project Standarts: 
 - Loging standarts
 - Naming standarts
  function, mmethod, variable => CAMEL
  class => PASCAL
  folder => KEBAB
  css => SNAKE
  -ERROR handling


  Traditional Api 
  Rest Api 
  GraphQL Api
  ...
  */

//30.12.2026- MIT TASK P

// function objectToArray(obj: object): any[] {
//   const result: any[] = [];

//   for (let key in obj) {
//     result.push([key, (obj as any)[key]]);
//   }

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// function calculateSumOfNumbers(arr: any[]) {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] === "number") {
//       sum += arr[i];
//     }
//   }

//   return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
// // 45

// function getSquareNumbers(numbers: number[]): object[] {
//   let result: object[] = [];

//   for (let i = 0; i < numbers.length; i++) {
//     let obj = {
//       number: numbers[i],
//       square: numbers[i] * numbers[i],
//     };

//     result.push(obj);
//   }

//   return result;
// }

// console.log(getSquareNumbers([1, 2, 3]));
