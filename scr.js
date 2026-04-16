let  choice = 0
let humanScore = 0 
let computerScore = 0 

function playerButton(){
const container = document.querySelector(".container")
container.addEventListener('click', (event)=> {
    let target = event.target;
    switch (target.id) {
      case "Rock":
        choice = 1
        break;
      case "Paper":
          choice = 2
          break;
      case "scissor":
          choice = 3;
          break;
    }      
    printPlayerChoice(choice);
    printComputerChoice()
});
}


function printPlayerChoice(choice){
  let text = ''
    if (choice === 1) text = 'rock'
    else if (choice === 2) text = 'paper'
    else text = 'scissors' 
  const container = document.querySelector(".container")
  const promt = document.createElement("p")

  promt.textContent = `The Player Chose : ${text}`

  container.appendChild(promt)
}

function printComputerChoice(){
  const text = getComputerChoice();
  
  const container = document.querySelector(".container")
  const body = document.createElement("p")
  body.textContent = `The Computer Chose: ${text}`
  container.appendChild(body)
}

function getComputerChoice() {
  let x = Math.floor(Math.random() * 10);

  if (x === 0) return "rock";
  else if (x > 0 && x <= 5) return "paper";
  else if (x > 5) return "scissors";
}



playerButton()
// printComputerChoice()
