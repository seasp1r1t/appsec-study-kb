"use strict";

/*
Сделать игру камень ножницы бумага
ф-ция принимает выбор игрока
если у тебя и у компа одинаковые значение - пишет Ничья
если ты выйграл - пишет ты выйграл
если проиграл - ты проиграл
компьютер загадывает рандомное значение - камень или ножницы или бумага

rock - paper - scissors

*/

const variants = ["rock", "paper", "scissors"]

function choice() {
    let idx = Math.floor(Math.random() * variants.length);
    return variants[idx]
}

function who_win(computer, player) {
    let result = "";

    let player_var = variants.includes(player);

    console.log(variants.includes(player))

    if (!variants.includes(player)) result = "Wrong value for var 'player'"
    else if (computer === player) result = "TIE!"
    else if ((player === "rock" && computer === "parer") || (player === "paper" && computer === "scissors") || (player === "scissors" && computer === "rock")) result = "YOU LOST!"
    else if ((player === "rock" && computer === "scissors") || (player === "paper" && computer === "rock") || (player === "scissors" && computer === "paper")) result = "YOU WIN!"
    return result;
}

let computer = choice()
let player = variants[1]
let result = who_win(computer, player)

console.log(`Your choice: "${player}"; computer choice: "${computer}". Game Result: "${result}"`)