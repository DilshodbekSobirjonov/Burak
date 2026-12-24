//task m

interface SquareResult {
  number: number;
  squared: number;
}

function getSquareNumbers(collection: number[]): SquareResult[] {
  const results: SquareResult[] = [];

  collection.forEach((ele) => {
    const squaredEle: number = ele ** 2;
    results.push({ number: ele, squared: squaredEle });
  });

  return results;
}

console.log(getSquareNumbers([1, 2, 3]));