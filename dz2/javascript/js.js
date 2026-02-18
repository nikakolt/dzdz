document.addEventListener("DOMContentLoaded" , function(){

const age = prompt("введите ваш возраст")
if (age < 65) {
console.log("Вам ещё рано на пенсию");} 
else {
console.log("Поздравляем с пенсионным возрастом!");
}


const number1 = prompt("введите первое число");
const number2 = prompt("введите второе число");
if (number1 > number2) {
    console.log("первое число больше")
}
 else if (number2 > number1) {
    console.log("второе число больше")
 }
 else {
    console.log("числа равны")
 }



 const num = prompt("Введите число:");
if (num % 2 === 0) {
    console.log("Это чётное число");
} else {
    console.log("Это нечётное число");
}




const secretNumber = 7;
const userGuess = prompt("Угадайте число от 1 до 10:");

if (userGuess == secretNumber) {
    console.log("Вы угадали!");
} else {
    console.log("Попробуйте ещё раз!");
}




const login = prompt("введите логин");
const pass = prompt("введите пароль");

if ( login === "admin" && pass === "12345"){
    console.log("добро пожаловать")
}
else{
    console.log("неверный логин или пароль")
}




const year = prompt("Введите год:");

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("Это високосный год");
} else {
    console.log("Это не високосный год");
}



const number3 = prompt("введите число")

if ( number3 > 100){
    console.log("большое число")
}
else if (number3 < 100) {
    console.log("маленькое число")
}
else {
    console.log("точно 100")
}







});