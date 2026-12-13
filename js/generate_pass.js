
"use strict";

/*
Есть строка
const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";

Сделать функцию, которая генерирует рандомный пароль по его длине

Например, я вызываю функцию generatePassword(4)
Мне печатается пароль из рандомных значений длиной 4

*/

const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";


function generatePassword(pass_length) {
    let pass_word = "";
    for (let i = 0; i < pass_length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        pass_word += charset[randomIndex];
    }
    return pass_word
}


let my_pass = generatePassword(4)
console.log(`My password is "${my_pass}"`)
