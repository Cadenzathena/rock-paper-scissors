// logic to get the computer to randomly pick from "rock", "paper" or "scissors".
// I wonder if I should be using Math.round() instead of Math.float() but it's probably fine
function getComputerChoice() {
    let pickedNumber = Math.round(Math.random() * (3.4 - 0.5) + 0.5);
    
    if (pickedNumber == 1) {
        return "rock";
    } else if (pickedNumber == 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

// User move input logic
console.log(getComputerChoice());

function getHumanChoice() {
    let humanMove = prompt("Rock, paper or scissors? What's your move?");

    switch (humanMove.toLowerCase()) {
        case "rock":
            return humanMove = "rock";
        case "paper":
            return humanMove = "paper";
        case "scissors":
            return humanMove = "scissors";
        default:
            alert("That's not a valid move!");
    }

    // if (humanMove.toLowerCase() == "rock".toLowerCase()
    //     || humanMove.toLowerCase() == "paper".toLowerCase()
    //     || humanMove.toLowerCase() == "scissors".toLowerCase()) {
    //         alert("yay!");
    // }
    // else {
    //     alert("That's not a valid move!");
    //     getHumanChoice();
    // }
}

console.log(getHumanChoice());

// Declaring scoring variables
let computerScore = 0;
let humanScore = 0;

