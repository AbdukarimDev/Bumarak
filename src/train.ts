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
