function getComputerChoice() {
  let x = Math.floor(Math.random() * 10);

  if (x === 0) return "rock";
  else if (x > 0 && x <= 5) return "paper";
  else if (x > 5) return "scissors";
}

function getPlayerChoice() {
  let choice = document.querySelector(#container)

  choice.addEventListener('click', (event) =>
  let target = event.target;
    switch (target.id) {
      case 1:
        choice = 1
        break;
      case 2:
          choice = 2
          break;
      case 3:
          choice = 3;
          break;
    }
  );

  if (choice === 1) return "rock";
  else if (choice === 2) return "paper";
  else return "scissors";
}

function printPlayerChoice(choice = getPlayerChoice()){
  const container = document.querySelector(#container)
  const promt = document.createElement("p")

  promt.textContent = `The Player Choose : ${choice}`

  container.appendChild(promt)
}

let humanScore = 0;
let computerScore = 0;

function playGame() {
  function playRound(computerChoice, playerChoice) {
    computerChoice = getComputerChoice();
    playerChoice = getPlayerChoice();

    if (computerChoice === "rock" && playerChoice === "paper") {
      console.log("Paper Beats Rock Player Wins. Plus 1 to player");
      humanScore++;
      return;
    } else if (computerChoice === "rock" && playerChoice === "scissors") {
      console.log("Rock Beats Scissors Computer Wins. Plus 1 to Computer.");
      computerScore++;
      return;
    } else if (computerChoice === "rock" && playerChoice === "rock") {
      console.log("Rock and Rock is a Draw. No points increased");
      return;
    } else if (computerChoice === "paper" && playerChoice === "rock") {
      console.log("Paper beats rock. Computer Wins. Plus 1 to Computer");
      computerScore++;
      return;
    } else if (computerChoice === "paper" && playerChoice === "scissors") {
      console.log("Scissors beats paper. Player Wins. Plus 1 to Player");
      humanScore++;
      return;
    } else if (computerChoice === "paper" && playerChoice === "paper") {
      console.log("Paper and paper is Draw. No Points increased");
      return;
    } else if (computerChoice === "scissors" && playerChoice === "paper") {
      console.log("Scissors beat paper. Computer Wins. Plus 1 to Computer");
      computerScore++;
      return;
    } else if (computerChoice === "scissors" && playerChoice === "rock") {
      console.log("Rock beats scissors. Player Wins. Plus 1 to Player.");
      humanScore++;
      return;
    } else if (computerChoice === "scissors" && playerChoice === "scissors") {
      console.log("Scissors and Scissors is Draw. No Points increased");
      return;
    }
  }
  let turn = 0;
  while (turn != 5) {
    playRound();
    turn++;
  }
  if (humanScore > computerScore) {
    console.log("Player Beats Computer. Hurray You Win.");
    console.log("Player Points: ", humanScore);
    console.log("Computer Points: ", computerScore);
  } else {
    console.log("Computer Wins. Better Luck Next time");
    console.log("Player Points: ", humanScore);
    console.log("Computer Points: ", computerScore);
  }
}

playGame();
