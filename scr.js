let  choice = 0
let humanScore = 0 
let computerScore = 0 

function playerButton(){
  let playerChoice = ""
  const container = document.querySelector(".container")
  container.addEventListener('click', (event)=> {
  
    let target = event.target;
    switch (target.id) {
      case "Rock":
        playerChoice = "rock"
        break;
      case "Paper":
          playerChoice = "paper"
          break;
      case "scissor":
          playerChoice = "scissors"
          break;
    }      
    let computerChoice = getComputerChoice()

    playGame(playerChoice, computerChoice)
});
}

function printChoices(player,computer){
  const container = document.querySelector(".container")
  const oldMsg = document.querySelectorAll(".game-msg")

  oldMsg.forEach(msg => msg.remove());


  const promt = document.createElement("p")
  promt.classList.add("game-msg")
  promt.textContent = `Player: ${player} | Computer: ${computer} `

  container.appendChild(promt)

}

function printScore(){
  const source = document.querySelector(".container")
  
  const oldMsg = document.querySelectorAll(".score-msg")

  oldMsg.forEach(msg => msg.remove());
  const res = document.createElement("p")
  res.classList.add("score-msg")
  res.textContent = `Player : ${humanScore} | Computer: ${computerScore}`

  source.appendChild(res) 
  
}


function getComputerChoice() {
  let x = Math.floor(Math.random() * 10);

  if (x === 0) return "rock";
  else if (x > 0 && x <= 5) return "paper";
  else if (x > 5) return "scissors";
}


function playGame(playerChoice, computerChoice) {

    printChoices(playerChoice, computerChoice);

    const container = document.querySelector(".container")
    const res = document.getElementById("result")

    if (computerChoice === playerChoice) {
      res.textContent = "Draw. No Points increased."
    }
    else if (computerChoice === "rock" && playerChoice === "paper") {
      res.textContent="Paper Beats Rock Player Wins. Plus 1 to player"
      humanScore++;
    } else if (computerChoice === "rock" && playerChoice === "scissors") {
      res.textContent="Rock Beats Scissors Computer Wins. Plus 1 to Computer.";
      computerScore++;
    } 
     else if (computerChoice === "paper" && playerChoice === "rock") {
      res.textContent="Paper beats rock. Computer Wins. Plus 1 to Computer";
      computerScore++;
    } else if (computerChoice === "paper" && playerChoice === "scissors") {
      res.textContent="Scissors beats paper. Player Wins. Plus 1 to Player";
      humanScore++;
    } else if (computerChoice === "scissors" && playerChoice === "paper") {
      res.textContent="Scissors beat paper. Computer Wins. Plus 1 to Computer";
      computerScore++;
    } else if (computerChoice === "scissors" && playerChoice === "rock") {
      res.textContent="Rock beats scissors. Player Wins. Plus 1 to Player.";
      humanScore++;
    }
     printScore()  
    }

playerButton()
