"use strict";

/*
Сделать функцию addNumber которая принимает число в качестве параметра
и 1) записывает это число в массив
2) печатается сообщение, что такое-то число занесено в массив (через
интерполяцию)

В этом же задании сделать функцию calculateAverage которая считает среднее значение
из нашего массива и выводи значение на консоль до 2 знаков после запятой
*/

let numbersArray = [];

function addNumber(num) {
    numbersArray.push(num)
    console.log(`Number "${num}" added to array.`)
}

function calculateAverage() {
    let sun_numbers = 0;
    for (let item of numbersArray){
        sun_numbers += item;
    }
    let float_num = sun_numbers / numbersArray.length
    console.log(`Average: "${float_num.toFixed(2)}"`)
}

addNumber(10)
addNumber(1)
addNumber(11)
calculateAverage()
