document.addEventListener("DOMContentLoaded", function () {
    
    let age = parseInt(prompt("Введите возраст:"));
    if (age < 65) {
        console.log("Вам ещё рано на пенсию");
    } else {
        console.log("Поздравляем с пенсионным возрастом!");
    }

    
    let a = parseInt(prompt("Введите первое число:"));
    let b = parseInt(prompt("Введите второе число:"));
    if (a > b) {
        console.log("Первое число больше");
    } else if (a < b) {
        console.log("Второе число больше");
    } else {
        console.log("Числа равны")
    }

    
    let num = parseInt(prompt("Введите число:"));
    if (num % 2 === 0) {
        console.log("Это чётное число");
    } else {
        console.log("Это нечётное число");
    }


    const secretNumber = 3;
    let choice = parseInt(prompt("Введите число:"));
    if (choice === secretNumber) {
        console.log("Вы угадали!")
    } else {
        console.log("Попробуйте ещё раз!")
    }

    
    let login = prompt("Введите логин:");
    let pass = prompt("Введите пароль:");
    if (login === "admin" && pass === "12345") {
        console.log("Добро пожаловать!");
    } else {
        console.log("Неверный логин или пароль")
    }

    
    let year = parseInt(prompt("Введите число:"));
    if (year % 4 === 0 && ((year % 100 === 0 && year % 400 === 0) || year % 100 !== 0)) {
        console.log("Это високосный год");
    } else {
        console.log("Это невисокосный год");
    }


    let c = parseInt(prompt("Введите число:"));
    if (c > 100) {
        console.log("Большое число");
    } else if (c < 100) {
        console.log("Маленькое число");
    } else {
        console.log("Точно 100!")
    }


});