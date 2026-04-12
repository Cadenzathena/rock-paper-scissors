// logic to get the computer to randomly pick from "rock", "paper" or "scissors".
// I wonder if I should be using Math.round() instead of Math.float() but it's probably fine
function getComputerChoice() {
    let pickedNumber = Math.round(Math.random() * (3.4 - 0.5) + 0.5);
    
    if (pickedNumber == 1) {
        return "Rock";
    } else if (pickedNumber == 2) {
        return "Paper";
    } else {
        return "Scissors";
    }
}

// User move input logic
console.log(getComputerChoice());

function getHumanChoice() {
    let humanMove = prompt("Rock, paper or scissors? What's your move?");

    if (humanMove.toLowerCase() == "rock".toLowerCase()
        || humanMove.toLowerCase() == "paper".toLowerCase()
        || humanMove.toLowerCase() == "scissors".toLowerCase()) {
            alert("yay!");
    }
    else {
        alert("That's not a valid move!");
        getHumanChoice();
    }
}

getHumanChoice();