// 🚩 logic to get the computer to randomly pick from "rock", "paper" or "scissors"
function getComputerChoice() {
    let pickedNumber = Math.round(Math.random() * (3.4 - 0.5) + 0.5);
    
    if (pickedNumber == 1) {
        computerValue = "rock";
        return computerValue;
    } else if (pickedNumber == 2) {
        computerValue = "paper";
        return computerValue;
    } else {
        computerValue = "scissors";
        return computerValue;
    }
}
let computerValue;

// 🚩 Human user move input logic
function getHumanChoice() {
    let humanMove = prompt("Rock, paper or scissors? What's your move?");

    switch (humanMove.toLowerCase()) {
        case "rock":
            humanValue = "rock";
            return humanValue;
        case "paper":
            humanValue = "paper";
            return humanValue;
        case "scissors":
            humanValue = "scissors";
            return humanValue;
        default:
            alert("That's not a valid move!");
    }
}
let humanValue;

// 🚩 Declaring scoring variables
let computerScore = 0;
let humanScore = 0;

// 🚩 Entire game start and end function
function playGame() {

    let i = 1;
    let roundNum = 0;
    do { // Round repeating logic
        i += 1;
        console.log("---------------")
        console.log(`--- Round ${roundNum += 1} ---`);
        console.log("---------------")
    playRound(getComputerChoice(), getHumanChoice()); // The function call
    console.log(`Computer pick was ${computerValue}`);
    console.log(`Your pick was ${humanValue}`);
    } while (i <= 5) // 5 Rounds!

    if (computerScore > humanScore) {
    console.log("You've been defeated by the computer 😭!");
} else if (computerScore < humanScore) {
    console.log("Epic victory, you beat the computer 🏆!")
} else if (computerScore == humanScore) {
    console.log("An unimaginable draw! how could this be!? 🤯")
}

// 🚩Play a single round and who wins logic
function playRound(computerChoice, humanChoice) { // These parameters could be named anything. Just named em' this way for better understanding
    function rockScissors() {
        if (computerChoice == "rock") {
            console.log("You lose! Rock beats scissors!");
            console.log(`Computer score: ${computerScore += 1}`);
        }
        else if (humanChoice == "rock") {
            console.log("You win!");
            console.log(`Your score: ${humanScore += 1}`);
        }
    }
        function rockPaper() {
        if (computerChoice == "paper") {
            console.log("You lose! Paper beats rock!");
            console.log(`Computer score: ${computerScore += 1}`);
        }
        else if (humanChoice == "paper") {
            console.log("You win!");
            console.log(`Your score: ${humanScore += 1}`);
        }
    }
        function scissorsPaper() {
        if (computerChoice == "scissors") {
            console.log("You lose! Scissors beats paper!");
            console.log(`Computer score: ${computerScore += 1}`);
        }
        else if (humanChoice == "scissors") {
            console.log("You win!");
            console.log(`Your score: ${humanScore += 1}!`);
        }
    }


    if ((computerChoice == "rock" || humanChoice == "rock") &&
        (computerChoice == "scissors" || humanChoice == "scissors")) {rockScissors();}
        
    else if ((computerChoice == "rock" || humanChoice == "rock") &&
        (computerChoice == "paper" || humanChoice == "paper")) {rockPaper();}
        
    else if ((computerChoice == "scissors" || humanChoice == "scissors") &&
        (computerChoice == "paper" || humanChoice == "paper")) {scissorsPaper();}

    else if (computerChoice == humanChoice) {console.log("Draw!");}
}
}

playGame();