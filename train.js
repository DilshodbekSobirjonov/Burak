
function wordCheck(word) {
    let reversed = word.split("").reverse()
    console.log(word.split(""))
    console.log(reversed)

    for(let i = 0; i < reversed.length; i++) {
        if(word.split("")[i] !== reversed[i]) {
            return false
        }
    }
    return true
}

wordCheck('dad')
let res = wordCheck('dad')
console.log(res)


// function reverseWords(word) {
//     console.log(word.split("").reverse().join(""))
// }

// reverseWords('Hello world')

// // task o
// function  calculateSumOfNumbers(arr) {
//     let newArr = 0

//     arr.filter((ele) => {
//        if(Number.isInteger(ele)) {
//             newArr += ele
//          } 
//          return newArr
//     })

//     console.log(newArr)
// }


//  calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) 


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
