// ================================
//        OSON MASALALAR (7 ta)
// ================================

// 1-masala
// Berilgan arrayga bitta qiymat qoâ€˜shing.
// Foydalanish: push()

const drinks = ["tea", "coffee", "coca-cola"];

function addToEnd(arr, value) {
  arr.push(value);
  console.log(arr);
}

addToEnd(drinks, "lipton");

// 2-masala
// Arrayning oxirgi elementini olib tashlang.
// Foydalanish: pop()

const fruits = ["apple", "banana", "cherry", "date"];

function removeLast(arr) {
  arr.pop();
  console.log(arr);
}

removeLast(fruits);

// 3-masala
// Array boshiga yangi element qoâ€˜shing.
// Foydalanish: unshift()

const colors = ["red", "blue", "green", "yellow"];

function addToStart(arr, value) {
  arr.unshift(value);
  console.log(arr);
}

addToStart(colors, "black");

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()

const animals = ["dog", "cat", "lion", "tiger"];

function removeFirst(arr) {
  arr.shift();
  console.log(arr);
}

removeFirst(animals);

// 5-masala
// Stringdagi boâ€˜sh joylarni olib tashlang.
// Foydalanish: trim()

const myName = "Zilola  ";

function cleanString(str) {
  console.log(str.trim());
}

cleanString(myName);

// 6-masala
// Berilgan string katta harflarga oâ€˜tkazilsin.
// Foydalanish: toUpperCase()

const mySureName = "Murodova";

function shout(str) {
  console.log(str.toUpperCase());
}

shout(mySureName);

// 7-masala
// Massivda qiymat bor-yoâ€˜qligini tekshiring.
// Foydalanish: includes()

const sports = ["soccer", "tennis", "cricket", "basketball"];

function hasValue(arr, value) {
  const result = arr.includes(value);
  console.log(result);
}
hasValue(sports, "valleyball");

// ================================
//     Oâ€˜RTACHA DARAJADAGI MASALALAR (7 ta)
// ================================

// 8-masala
// Berilgan soâ€˜z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()

const company = "Apple";

function startsWithA(str) {
  console.log(str.startsWith("a"));
}

startsWithA(company);

// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()

const food = ["pizza", "burger", "pasta", "salad"];

function containsApple(arr) {
  console.log(arr.includes("apple"));
}

containsApple(food);

// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()

const person = {
  name: "Zilow",
  age: 16,
};

function getKeys(obj) {
  const result = Object.keys(obj);
  console.log(result);
}

getKeys(person);

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga oâ€˜tkazing.
// Foydalanish: Object.values()

function getValues(obj) {
  const result = Object.values(obj);
  console.log(result);
}
getValues(person);

// 12-masala
// String ichidagi barcha boâ€˜sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")

const text = " H e l l o  W o r l d ";

function removeSpaces(str) {
  const result = str.replaceAll(" ", "");
  console.log(result);
}

removeSpaces(text);

// 13-masala
// Arrayning teskari koâ€˜rinishini qaytaring.
// Foydalanish: reverse()

const languages = ["English", "French", "Italian", "Russian"];

function reverseArray(arr) {
  const result = arr.reverse();
  console.log(result);
}

reverseArray(languages);

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()

function objectToEntries(obj) {
  const result = Object.entries(obj);
  console.log(result);
}

objectToEntries(person);

// ================================
//         QIYIN MASALALAR (7 ta)
// ================================

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()

const user = {
  login: "Zilow",
  password: "12345678",
  admin: true,
};

function hasAdmin(obj) {
  const result = obj.hasOwnProperty("admin");
  console.log(result);
}

hasAdmin(user);

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()

const myPhone = "Iphone 16 Pro Max";

function lastThree(str) {
  //  1-usul const result = str.slice(-3);
  //  2-usul const result = str.slice(str.length - 3);
  //    3-usul
  const result = str.slice(14, 17);
  console.log(result);
}
lastThree(myPhone);

// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoâ€˜shing.

const person2 = {
  name: "Yosh",
  age: 16,
};
function increaseAge(obj) {
  const entries = Object.entries(obj);
  const result = Object.fromEntries(entries);
  result.age += 1;
  console.log(result);
}
increaseAge(person2);

// 18-masala
// Stringni ichidagi har bir boâ€˜shliqdan keyin vergul qoâ€˜shing.
// Masalan: "salom dunyo" => "salom, dunyo"

const greeting = "salom dunyo";

function addComma(str) {
  const result = str.replaceAll(" ", ", ");
  console.log(result);
}

addComma(greeting);

// 19-masala
// Massivda oxirgi boâ€˜lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()

const fruitsList = ["apple", "banana", "cherry", "banana", "date"];

function lastBananaIndex(arr) {
  const index = arr.lastIndexOf("banana");
  console.log(index);
}
lastBananaIndex(fruitsList);

// 20-masala
// Massivda 2-dan 5-gacha boâ€˜lgan elementlarni kesib oling.
// Foydalanish: slice()

const foods = ["pizza", "burger", "pasta", "salad", "sushi", "tacos", "ramen"];

function sliceMiddle(arr) {
  const result = arr.slice(2, 6);
  console.log(result);
}

sliceMiddle(foods);

// 21-masala
// String ichida "javascript" soâ€˜zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()

const sentences =
  "I am learning JavaScript every day. JavaScript is a versatile programming language. Many web developers use JavaScript for frontend development. JavaScript can also be used for backend with Node.js. I enjoy solving problems using JavaScript.";

function shortenJS(str) {
  const result = str.replaceAll("JavaScript", "JS");
  console.log(result);
}

shortenJS(sentences);
