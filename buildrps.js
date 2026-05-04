const rps = {
  playerScore: 0,
  computerScore: 0,

  getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
  },

  playRound(playerChoice) {
    const computerChoice = this.getComputerChoice();

    if (playerChoice === computerChoice) {
      return "tie";
    }

    if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      this.playerScore++;
      return "player";
    }

    this.computerScore++;
    return "computer";
  }
};

function play(playerChoice) {
  const result = rps.playRound(playerChoice);

  document.getElementById("result").textContent = "Winner: " + result;
  document.getElementById("playerScore").textContent = rps.playerScore;
  document.getElementById("computerScore").textContent = rps.computerScore;
}