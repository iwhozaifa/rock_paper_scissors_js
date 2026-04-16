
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
      res.textContent=("Paper Beats Rock Player Wins. Plus 1 to player");
      humanScore++;
      return;
    } else if (computerChoice === "rock" && playerChoice === "scissors") {
      res.textContent=("Rock Beats Scissors Computer Wins. Plus 1 to Computer.");
      computerScore++;
      return;
    } else if (computerChoice === "rock" && playerChoice === "rock") {
      res.textContent=("Rock and Rock is a Draw. No points increased");
      return;
    } else if (computerChoice === "paper" && playerChoice === "rock") {
      res.textContent=("Paper beats rock. Computer Wins. Plus 1 to Computer");
      computerScore++;
      return;
    } else if (computerChoice === "paper" && playerChoice === "scissors") {
      res.textContent=("Scissors beats paper. Player Wins. Plus 1 to Player");
      humanScore++;
      return;
    } else if (computerChoice === "paper" && playerChoice === "paper") {
      res.textContent=("Paper and paper is Draw. No Points increased");
      return;
    } else if (computerChoice === "scissors" && playerChoice === "paper") {
      res.textContent=("Scissors beat paper. Computer Wins. Plus 1 to Computer");
      computerScore++;
      return;
    } else if (computerChoice === "scissors" && playerChoice === "rock") {
      res.textContent=("Rock beats scissors. Player Wins. Plus 1 to Player.");
      humanScore++;
      return;
    } else if (computerChoice === "scissors" && playerChoice === "scissors") {
      res.textContent=("Scissors and Scissors is Draw. No Points increased");
      return;
    }
  }
  let turn = 0;
  while (turn != 5) {
    playRound();
    turn++;
  }
  if (humanScore > computerScore) {
    res.textContent=("Player Beats Computer. Hurray You Win.");
    res.textContent=("Player Points: ", humanScore);
    res.textContent=("Computer Points: ", computerScore);
  } else {
    res.textContent=("Computer Wins. Better Luck Next time");
    res.textContent=("Player Points: ", humanScore);
    res.textContent=("Computer Points: ", computerScore);
  }
}

playGame();
