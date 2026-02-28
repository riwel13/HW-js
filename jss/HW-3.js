const result = 5+5+`5`;
console.log(result);
console.log(typeof result);


const email = "karina.velmushkina@gmail.com";
const emailCorrect = email.includes("@");
const emailLength = email.length;
console.log(emailCorrect, emailLength);

const firstPart = "My";
const secondPart = "name";
const thirdPart = "is";
const fullName = firstPart + " "  + secondPart + " "  + thirdPart + " "  + "Viktor";
console.log(fullName);

const userName = "Karina";
const payment = 100;
const message = `Дякуємо, ${userName}! До сплати ${payment} гривень!!!!`;
alert(message);