const storedData = JSON.parse(localStorage.getItem("score"));
const scoring = storedData || {
  player: {
    wins: 0,
  },
  computer: {
    wins: 0,
  },
  tieCounter: 0,
};
const playerScore = window.document.getElementById("player-score");
const computerScore = window.document.getElementById("computer-score");
const tieScore = window.document.getElementById("tie-score");
const playerText = window.document.getElementById("player-text");
const computerText = window.document.getElementById("computer-text");
const resultText = window.document.getElementById("result-text");
const resetText = window.document.getElementById("reset-text");
const autoButton = window.document.querySelector(".auto-btn");

window.console.log(scoring);
playerScore.textContent = scoring.player.wins;
computerScore.textContent = scoring.computer.wins;
tieScore.textContent = scoring.tieCounter;

function computerChoice() {
  const number = Math.random();
  let pick = "";
  if (number >= 0 && number < 1 / 3) {
    pick = "Rock";
    window.console.log(`Computer: ${pick}`);
  } else if (number >= 1 / 3 && number < 2 / 3) {
    pick = "Paper";
    window.console.log(`Computer: ${pick}`);
  } else if (number >= 2 / 3 && number <= 1) {
    pick = "Scissors";
    window.console.log(`Computer: ${pick}`);
  }

  return pick;
}

function checkWinner(playerPick, computerPick) {
  let result = "";
  switch (playerPick) {
    case "Rock":
      if (computerPick === "Rock") {
        setTimeout(function () {
          result = "Tie!";
          scoring.tieCounter++;
          window.console.log("Tie!");
          resultText.textContent = result;
          tieScore.textContent = scoring.tieCounter;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else if (computerPick === "Paper") {
        setTimeout(function () {
          result = "Computer Win!";
          scoring.computer.wins++;
          window.console.log("Computer Win!");
          resultText.textContent = result;
          computerScore.textContent = scoring.computer.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else {
        setTimeout(function () {
          result = "Player Win!";
          scoring.player.wins++;
          window.console.log("Player Win!");
          resultText.textContent = result;
          playerScore.textContent = scoring.player.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      }
      break;

    case "Paper":
      if (computerPick === "Rock") {
        setTimeout(function () {
          result = "Player Win!";
          scoring.player.wins++;
          window.console.log("Player Win!");
          resultText.textContent = result;
          playerScore.textContent = scoring.player.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else if (computerPick === "Paper") {
        setTimeout(function () {
          result = "Tie!";
          scoring.tieCounter++;
          window.console.log("Tie!");
          resultText.textContent = result;
          tieScore.textContent = scoring.tieCounter;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else {
        setTimeout(function () {
          result = "Computer Win!";
          scoring.computer.wins++;
          window.console.log("Computer Win!");
          resultText.textContent = result;
          computerScore.textContent = scoring.computer.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      }
      break;

    case "Scissors":
      if (computerPick === "Rock") {
        setTimeout(function () {
          result = "Computer Win!";
          scoring.computer.wins++;
          window.console.log("Computer Win!");
          resultText.textContent = result;
          computerScore.textContent = scoring.computer.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else if (computerPick === "Paper") {
        setTimeout(function () {
          result = "Player Win!";
          scoring.player.wins++;
          window.console.log("Player Win!");
          resultText.textContent = result;
          playerScore.textContent = scoring.player.wins;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      } else {
        setTimeout(function () {
          result = "Tie!";
          scoring.tieCounter++;
          window.console.log("Tie!");
          resultText.textContent = result;
          tieScore.textContent = scoring.tieCounter;
          consoleResult();
          localStorage.setItem("score", JSON.stringify(scoring));
          setTimeout(function () {
            playerText.textContent = "";
            computerText.textContent = "";
            resultText.textContent = "";
            spamPrevention = false;
          }, 1000);
        }, 1000);
      }
      break;
  }

  return result;
}

function consoleResult() {
  window.console.log(`Player Wins: ${scoring.player.wins}`);
  window.console.log(`Computer Wins: ${scoring.computer.wins}`);
  window.console.log(`Tie: ${scoring.tieCounter}`);
  window.console.log("---------------------------");
}

let spamPrevention = false;

function play(playerChoice) {
  if (!spamPrevention) {
    const playerPick = playerChoice;
    if (playerPick === "Rock") {
      playerText.textContent = playerPick;
      playerText.append(" 👊");
    } else if (playerPick === "Paper") {
      playerText.textContent = playerPick;
      playerText.append(" 🖐️");
    } else if (playerPick === "Scissors") {
      playerText.textContent = playerPick;
      playerText.append(" ✌️");
    }
    spamPrevention = true;
    setTimeout(function () {
      const computerPick = computerChoice();
      if (computerPick === "Rock") {
        computerText.textContent = "👊 ";
        computerText.append(computerPick);
      } else if (computerPick === "Paper") {
        computerText.textContent = "🖐️ ";
        computerText.append(computerPick);
      } else if (computerPick === "Scissors") {
        computerText.textContent = "✌️ ";
        computerText.append(computerPick);
      }
      const winner = checkWinner(playerPick, computerPick);
    }, 1600);
  }
}

function resetScore() {
  if (
    scoring.player.wins !== 0 ||
    scoring.computer.wins !== 0 ||
    scoring.tieCounter !== 0
  ) {
    scoring.player.wins = 0;
    scoring.computer.wins = 0;
    scoring.tieCounter = 0;
    playerScore.textContent = scoring.player.wins;
    computerScore.textContent = scoring.computer.wins;
    tieScore.textContent = scoring.tieCounter;
    window.console.log("Score reset!");
    consoleResult();
    setTimeout(() => window.alert("Score reset!"), 50);

    localStorage.removeItem("score");
  }

  return;
}

let isAutoPlay = false;
let intervalId = undefined;

function automate() {
  if (!isAutoPlay) {
    const autoPlay = () => {
      isAutoPlay = true;
      const buttons = window.document.querySelectorAll(".btn");
      buttons.forEach((e) => {
        e.disabled = true;
        e.style.pointerEvents = "none";
      });
      const playerChoice = Math.random();
      if (playerChoice <= 1 / 3) return "Rock";
      else if (playerChoice > 1 / 3 && playerChoice <= 2 / 3) return "Paper";
      else return "Scissors";
    };
    intervalId = setInterval(() => {
      const playerChoice = autoPlay();
      play(playerChoice);
    }, 300);
    autoButton.textContent = "Off Auto";
  } else {
    isAutoPlay = false;
    const buttons = window.document.querySelectorAll(".btn");
    buttons.forEach((e) => {
      e.disabled = false;
      e.style.pointerEvents = "auto";
    });
    clearInterval(intervalId);
    autoButton.textContent = "Auto";
  }
}
