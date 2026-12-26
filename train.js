// task N

function palindromCheck(word) {
    let wordArr = [...word]
    let newWord = [...word].reverse()

    for(let i = 0; i < wordArr.length; i++) {
        if(wordArr[i] !== newWord[i]) {
            return false
        }
    }
    return true
}
console.log(palindromCheck("dadaad"))