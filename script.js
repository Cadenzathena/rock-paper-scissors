// logic to get the computer to randomly pick from "rock", "paper" or "scissors"
let computerValue;

function getComputerChoice() {
    let pickedNumber = Math.round(Math.random() * (3.4 - 0.5) + 0.5);
    
    switch (pickedNumber) {
        case 1:
            return computerValue = "rock";
        case 2:
            return computerValue = "paper";
        case 3:
            return computerValue = "scissors";
    }
}



// querySelectorAll puts all the buttons into some sort of array. (Hence the forEach to target em' individually).
// When the button is clicked, the promise is resolved and we can return the
// handy expression for the resolution.
const btnRef = document.querySelectorAll("button");
let humanValue;

function getHumanChoice() {
    return new Promise(resolve => {
        btnRef.forEach(item => {item.addEventListener("click", () =>
            {resolve(humanValue = item.textContent)}
        )})
    })
}



let computerScore = 0;
let humanScore = 0;

const box3Ref = document.querySelector("#box3");
const scoreTallyRef = document.createElement("p");
scoreTallyRef.textContent = "Make your Pick!";
box3Ref.insertBefore(scoreTallyRef, box3Ref.children[1]);

const yourScoreRef = document.querySelector(".your-score-ref");
const compScoreRef = document.querySelector(".comp-score-ref");

function scoreTally() {
    yourScoreRef.textContent = `Your score: ${humanScore}`;
    compScoreRef.textContent = `Computer score: ${computerScore}`;
}


// await in the argument of playRound ensures that getHumanChoice is resolved,
// (a button was clicked), before moving to the next loop.
async function playGame() {

    for(let i = 1; i <= 5; i++) {
        playRound(getComputerChoice(), await getHumanChoice());
        scoreTally();
    }

    if (computerScore > humanScore) {
    console.log("You've been defeated by the computer! 😭");
    scoreTallyRef.textContent = "You've been defeated by the computer! 😭";

    } else if (computerScore < humanScore) {
    console.log("Epic victory, you beat the computer! 🏆");
    scoreTallyRef.textContent = "Epic victory, you beat the computer! 🏆";

    } else if (computerScore == humanScore) {
    console.log("An unimaginable draw! how could this be!? 🤯");
    scoreTallyRef.textContent = "An unimaginable draw! how could this be!? 🤯";
    }
}



function playRound(compChoicePara, humChoicePara) {
    if ((compChoicePara == "rock" || humChoicePara == "rock") &&
        (compChoicePara == "scissors" || humChoicePara == "scissors")) {

            switch (compChoicePara) {
                case "rock":
                    console.log("You lose! Rock beats scissors!");
                    console.log(`Computer score: ${computerScore += 1}`);
                    break;
                default:
                    console.log("You win!");
                    console.log(`Your score: ${humanScore += 1}`);
                    break;
            }

    } else if ((compChoicePara == "rock" || humChoicePara == "rock") &&
        (compChoicePara == "paper" || humChoicePara == "paper")) {

            switch (compChoicePara) {
                case "paper":
                    console.log("You lose! Paper beats rock!");
                    console.log(`Computer score: ${computerScore += 1}`)
                    break;
                default:
                    console.log("You win!");
                    console.log(`Your score: ${humanScore += 1}`);
                    break;
            }

    } else if ((compChoicePara == "scissors" || humChoicePara == "scissors") &&
        (compChoicePara == "paper" || humChoicePara == "paper")) {

            switch (compChoicePara) {
                case "scissors":
                    console.log("You lose! Scissors beats paper!");
                    console.log(`Computer score: ${computerScore += 1}`);
                    break;
                default:
                    console.log("You win!");
                    console.log(`Your score: ${humanScore += 1}`);
                    break;
            }

    } else if (compChoicePara === humChoicePara) {console.log("Draw!")}
}

playGame();