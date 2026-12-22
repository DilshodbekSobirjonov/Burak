//taskk l 

function reverseSentence(word) {
  let a = word.split(" ");

  for (let i = 0; i < a.length; i++) {
    a[i] = a[i].split("").reverse().join("");
  }

  console.log(a.join(" "));
}
 reverseSentence("we like coding!") 