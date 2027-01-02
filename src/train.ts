/* Project Standards:
  - Logging standards
  - Naming standards:
      function, method, variable => CAMEL
      class => PASCAL
      folder => KEBAB
      css => SNAKE
  - Error handling

*/

// task q

function hasProperty(obj: Record<string, unknown>, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW" }, "name")); // true
console.log(hasProperty({ name: "BMW" }, "model")); // false


//task p 

function objectToArray(obj: object) {
  const array: any[] = Object.entries(obj)
  return array
}



objectToArray({a: 10, b: 20})
console.log(objectToArray({a: 10, b: 20})) // return [["a", 10], ["b", 20]]

// task o
// function calculateSumOfNumbers(
//   arr: unknown[]
// ) {
//   let sum: number = 0;

//   arr.forEach((ele) => {
//     if (typeof ele === "number" && Number.isInteger(ele)) {
//       sum += ele;
//     }
//   });

//   console.log(sum);
// }

// calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]);

// //task m

// interface SquareResult {
//   number: number;
//   squared: number;
// }

// function getSquareNumbers(collection: number[]): SquareResult[] {
//   const results: SquareResult[] = [];

//   collection.forEach((ele) => {
//     const squaredEle: number = ele ** 2;
//     results.push({ number: ele, squared: squaredEle });
//   });

//   return results;
// }

// console.log(getSquareNumbers([1, 2, 3]));
