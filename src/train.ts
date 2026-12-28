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
function calculateSumOfNumbers(arr: any[]) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "number") {
      sum += arr[i];
    }
  }

  return sum;
}

console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));
// 45

function getSquareNumbers(numbers: number[]): object[] {
  let result: object[] = [];

  for (let i = 0; i < numbers.length; i++) {
    let obj = {
      number: numbers[i],
      square: numbers[i] * numbers[i],
    };

    result.push(obj);
  }

  return result;
}

console.log(getSquareNumbers([1, 2, 3]));
