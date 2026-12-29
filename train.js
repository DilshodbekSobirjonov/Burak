// task o
function  calculateSumOfNumbers(arr) {
    let newArr = 0

    arr.filter((ele) => {
       if(Number.isInteger(ele)) {
            newArr += ele
         } 
         return newArr
    })

    console.log(newArr)
}


 calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) 


// task N

// function palindromCheck(word) {
//     let wordArr = [...word]
//     let newWord = [...word].reverse()

//     for(let i = 0; i < wordArr.length; i++) {
//         if(wordArr[i] !== newWord[i]) {
//             return false
//         }
//     }
//     return true
// }
// console.log(palindromCheck("dadaad"))
// console.log('dad'.split('').reverse().join('') === 'dad')
