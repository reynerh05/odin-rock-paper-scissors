console.log("Hello world!");

function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3);
  let computer;
  choice = choice + 1;
  if (choice == 1) {
    computer = "ROCK";
  } else if (choice == 2) {
    computer = "PAPER";
  } else if (choice == 3) {
    computer = "SCISSORS";
  }
  console.log("COMPUTER: " + computer);
  return computer;
}

function getHumanChoice() {
  let choice = prompt("Rock, Paper, Scissors!");
  choice = choice.toUpperCase();
  console.log("HUMAN: " + choice);
  return choice;
}

function playRound(humanChoice, computerChoice) {
  let round;
  if (humanChoice == "ROCK" && computerChoice == "ROCK") {
    round = "DRAW!";
  } else if (humanChoice == "ROCK" && computerChoice == "PAPER") {
    round = "LOSE!";
    computerScore = computerScore + 1;
  } else if (humanChoice == "ROCK" && computerChoice == "SCISSORS") {
    round = "WIN!";
    humanScore = humanScore + 1;
  } else if (humanChoice == "PAPER" && computerChoice == "ROCK") {
    round = "WIN!";
    humanScore = humanScore + 1;
  } else if (humanChoice == "PAPER" && computerChoice == "PAPER") {
    round = "DRAW!";
  } else if (humanChoice == "PAPER" && computerChoice == "SCISSORS") {
    round = "LOSE!";
    computerScore = computerScore + 1;
  } else if (humanChoice == "SCISSORS" && computerChoice == "ROCK") {
    round = "LOSE!";
    computerScore = computerScore + 1;
  } else if (humanChoice == "SCISSORS" && computerChoice == "PAPER") {
    round = "WIN!";
    humanScore = humanScore + 1;
  } else if (humanChoice == "SCISSORS" && computerChoice == "SCISSORS") {
    round = "DRAW!";
  } else {
    return console.log("Invalid");
  }
  return console.log(round);
}

function playGame() {
  for (let i = 1; i <= 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
    console.log("HUMAN: " + humanScore, "COMPUTER: " + computerScore);
  }
  console.log("=====FINAL SCORE=====");
  console.log("HUMAN: " + humanScore, "COMPUTER: " + computerScore);
  if (humanScore > computerScore){
    console.log("You WIN!");
  }
  else if (humanScore < computerScore){
    console.log("You LOSE!");
  }
  else {
    console.log("It's a TIE!");
  }
  return;
}

let humanScore = 0;
let computerScore = 0;
playGame();
