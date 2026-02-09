function getComputerChoice() {
  let x = Math.floor(Math.random() * 10);

  if (x === 0) return "rock";
  else if (x > 0 && x <= 5) return "paper";
  else if (x > 5) return "scissors";
}

function getPlayerChoice() {
  let choice = parseInt(prompt("Pick one 1.Rock 2.Paper 3.Scissors"));

  if (choice === 1) return "rock";
  else if (choice === 2) return "paper";
  else return "scissors";
}
