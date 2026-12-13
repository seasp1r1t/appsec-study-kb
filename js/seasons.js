"use strict";

/*
сделать функцию getSeason которая принимает 2 параметра: month, temperature

сделать проверку если месяц введен НЕ в промежутке 1 и 12, то выводить сообщение ошибка

Затем проверки следующие
если месяц 12 1 и 2 и темп <=5 - то это зима
если месяц между 3 и 5 и темп <20 - то это весна
если месяц между 6 и 8 и темп >20 - то это лето
если месяц между 9 и 11 и темп 5 - 20 - то осень
в противном случае - несоответствия сезона
*/


function getSeason(month, temperature) {
    if ((month < 1) || (month > 12)) console.error("Wrong value for var 'month'")
    else if ([1, 2, 12].includes(month) && temperature <= 5) console.log("WINTER")
    else if (month >= 3 && month <= 5 && temperature < 20) console.log("SPRING")
    else if (month >= 6 && month <= 8 && temperature > 20) console.log("SUMMER")
    else if (month >= 9 && month <= 11 && temperature >= 5 && temperature <= 20) console.log("AUTUMN")
    else console.log("Season mismatch")
}

getSeason(1, 2)