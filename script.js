//   1
function wordVowel(word) {
  const vowel = "აეიოუ";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (vowel.includes(word[i])) {
      count++;
    }
  }
  return count;
}

console.log(wordVowel("აეროდრომი"));

//   2
function wordConst(word) {
  const vowel = "აეიოუ";
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    if (!vowel.includes(word[i])) {
      count++;
    }
  }
  return count;
}

console.log(wordConst("დენცქვიტა"));

//   3
function firstVowel(word) {
  const vowel = "აეიოუ";
  for (let i = 0; i < word.length; i++) {
    if (vowel.includes(word[i])) {
      return word[i];
    }
  }
}
console.log(firstVowel("პერიფერია"));

//   4
function upperCases(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const upper = word[i];
    if (upper >= "A" && upper <= "Z") {
      count++;
    }
  }
  return count;
}

console.log(upperCases("Beats Create ENERGY"));

function lowerCass(word) {
  let count = 0;
  for (let i = 0; i < word.length; i++) {
    const lower = word[i];
    if (lower >= "a" && lower <= "z") {
      count++;
    }
  }
  return count;
}

console.log(lowerCass("Beats Create ENERGY"));
