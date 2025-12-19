const logItems = function (array = "array") {
  for (let i = 0; i < array.length; i += 1) {
    console.log(`${i + 1} - ${array[i]}`);
  }
  return;
};

const names = ["Mango", "Poly", "Ajax"];

logItems(names);

const calculateEngravingPrice = function (message, pricePerWord) {
  const lengthOfMessage = message.split(" ").length;
  console.log(lengthOfMessage * pricePerWord);
  return;
};

const engraving = "Квітковий візерунок, вигравіруваний на срібному кільці";

calculateEngravingPrice(engraving, 20);

const findLongestWord = function (string = "string") {
  const toArray = string.split(" ");
  let biggestWord = toArray[0];
  for (let i = 1; i < toArray.length; i += 1) {
    if (biggestWord.length < toArray[i].length) {
      biggestWord = toArray[i];
    }
  }
  return console.log(biggestWord);
};

const myString = "в рядку будуть тільки слова і прогалини";

findLongestWord(myString);

const formatString = function (string = "string") {
  if (string.length <= 40) {
    return console.log(string);
  }
  if (string.length > 40) {
    const shortenedString = string.slice(0, 40);
    const newString = shortenedString.concat("...");
    return console.log(newString);
  }
};

const string =
  "Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки '...', після чого повертає укорочену версію.";

formatString(string);

const calculateNumbersSum = function () {
  let input;
  const numbers = [];
  let total = 0;

  do {
    input = prompt("Write a number");
    if (input !== null) {
      const number = +input;
      if (Number.isNaN(number)) {
        return alert("Було введено не число, попробуйте ще раз");
      }
      numbers.push(number);
    }
  } while (input !== null && input !== "");

  if (numbers.length !== 0) {
    for (const num of numbers) {
      total += num;
    }
  }
  return `Загальна сума чисел дорівнює ${total}`;
};
const sumOfNumber = calculateNumbersSum();

console.log(sumOfNumber);
