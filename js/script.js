// Якщо змінна більше нуля - виведіть true, менше - false
//Перевірте це на варіантах  1, 0, -3.

let num = Number(prompt("Введіть число"));

num > 0 ? console.log("true") : console.log("false");

// Якщо змінна ="test" - виведіть true,
//Перевірте це на варіантах  'test', "qwerty", true

let str = prompt("Введіть test").toLowerCase();

str === "test" ? console.log("true") : console.log("false");

// Якщо змінна більше 10 -  відніміть 5,
//менше - додайте 5, результат виведіть в консоль
//Перевірте це на варіантах  1, 10, 13.

num > 10 ? console.log(num - 5) : console.log(num + 5);

//Зробіть сервіс який отримує число від 1 до 12
// виведіть місяць який дорівнює числу

let month = Number(prompt("Введіть номер місяця"));

switch (month) {
  case 1:
    console.log("Січень");
    break;
  case 2:
    console.log("Лютий");
    break;
  case 3:
    console.log("Березень");
    break;
  case 4:
    console.log("Квітень");
    break;
  case 5:
    console.log("Травень");
    break;
  case 6:
    console.log("Червень");
    break;
  case 7:
    console.log("Липень");
    break;
  case 8:
    console.log("Серпень");
    break;
  case 9:
    console.log("Вересень");
    break;
  case 10:
    console.log("Жовтень");
    break;
  case 11:
    console.log("Листопад");
    break;
  case 12:
    console.log("Грудень");
    break;
  default:
    console.log(`Помилка ${expr}.`);
}

//Зробіть сервіс який отримує тризначне число
//Поверніть користувачу сумму цих чисел

let arrSum = prompt("Введіть тризначне число").split("");
let result = 0;
for (let value of arrSum) {
  result += Number(value);
}

console.log(result);
