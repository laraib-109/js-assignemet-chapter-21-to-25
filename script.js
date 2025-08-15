// CHAPTER # 21
// QUESTION # 1

// var firstname = prompt("enter your first name?")
// var lastname = prompt("enter your last name?")
// var fullname = firstname + " " + lastname;
// alert(" Hello " +  fullname  + " ! ")

// CHAPTER # 21
// QUESTION # 2
var favPhone = prompt("Enter your favorite mobile phone model:");
document.write("My favorite phone is: " + favPhone + "<br>");
document.write("Length of string: " + favPhone.length + "<br><br>");

// CHAPTER # 21
// QUESTION # 3
var word = "Pakistani";
var indexN = word.indexOf("n");
document.write(" String: " + word + "<br>");
document.write(" Index of 'n': " + indexN + "<br><br>");

// CHAPTER # 22
// QUESTION # 4

var text = "Hello World";
var lastIndexL = text.lastIndexOf("l");
document.write("String: " + text + "<br>");
document.write(" Last index of 'l': " + lastIndexL);


// CHAPTER # 22
// QUESTION # 5

var word = "Pakistani";
var charAt3 = word.charAt(3);
document.write(" String: " + word + "<br>");
document.write("Character at index 3: " + charAt3 + "<br><br>");


// CHAPTER # 22
// QUESTION # 6

var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName.concat("  ", lastName);
alert(" Hello, " + fullName + " ! ");

// CHAPTER # 22
// QUESTION # 7

var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity + "<br><br>");


// CHAPTER # 23
// QUESTION # 8

var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
document.write("Message: " + message + "<br>");
document.write("After replacement: " + newMessage + "<br><br>");

// CHAPTER # 22
// QUESTION # 9
var strValue = "472";
document.write("Value: " + strValue + "<br>");
document.write("Type: " + typeof strValue + "<br>");
var numValue = Number(strValue);
document.write("Value: " + numValue + "<br>");
document.write("Type: " + typeof numValue + "<br>");

// CHAPTER # 23
// QUESTION # 10


let Input = prompt("Enter text:");
let upperCaseInput = Input.toUpperCase();

console.log("User input:", Input);
console.log("Upper case:", upperCaseInput);

// CHAPTER # 23
// QUESTION # 11

let userInput = prompt("Enter text:");
let titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
console.log("User input:", userInput);
console.log("Title case:", titleCaseInput);

// CHAPTER # 23
// QUESTION # 12

var num = 35.36;
var strNum = num.toString();
var result = strNum.replace('.', '');

console.log("Number:", num);
console.log("Result:", result);

// CHAPTER # 24
// QUESTION # 13

let username = prompt("Enter your username:");

function hasSpecialChar(name) {
  const specialChars = [ ' @ ', ',', ' . ', '!'];

  for (let i = 0; i < specialChars.length; i++) {
    if (name.includes(specialChars[i])) {
      return true;
    }
  }
  return false;
}

while (hasSpecialChar(username)) {
  username = prompt("Please enter a valid username (no @ , . ! allowed):");
}

console.log("Your username is:", username);


// CHAPTER # 24
// QUESTION # 14


let items = ["cake", "apple pie", "cookie", "chips", "patties"];

let searchItem = prompt("What do you want to order?");
let searchLower = searchItem.toLowerCase();

let found = false;
for (let i = 0; i < items.length; i++) {
  if (items[i].toLowerCase() === searchLower) {
    found = true;
    break;
  }
}

if (found) {
  alert(searchItem + " is available in the list.");
} else {
  alert(searchItem + " is not available. Sorry!");
}

// CHAPTER # 24
// QUESTION # 15

function isValidPassword(pwd) {
  return /^[a-zA-Z][a-zA-Z0-9]{5,}$/.test(pwd);
}

let password = prompt("Enter password:");

while (!isValidPassword(password)) {
  alert("Invalid password. Must start with a letter, have letters and numbers, and be at least 6 characters long.");
  password = prompt("Enter password:");
}

console.log("Valid password:", password);

// CHAPTER # 25
// QUESTION # 16

var university = "University of Karachi";
var arr = university.split("  ");

console.log(arr);

arr.forEach(function(element) {
  console.log(element);
});


// CHAPTER # 25
// QUESTION # 17

let search = prompt("Enter something:");
let lastChar = search.charAt(search.length - 1);

console.log("User input:", search);
console.log("Last character of input:", lastChar);


// CHAPTER # 25
// QUESTION # 18

let texts = "The quick brown fox jumps over the lazy dog";
let words = texts.toLowerCase().split(" ");
let count = words.filter(word => word === "the").length;

console.log(`There are ${count} occurrence(s) of word 'the'`);


