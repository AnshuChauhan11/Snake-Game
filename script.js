const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const restartButton = document.querySelector(".btn-restart");

// for the start game again and after game over
const startGameModal = document.querySelector(".start-game");
const GameOverModal = document.querySelector(".game-over");

// pick high-score ,score and time for set
const highScoreEl = document.querySelector("#high-score");
const ScoreEl = document.querySelector("#score");
const TimeEl = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

// let highScore=0
let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = "00:00";

// final set high score
highScoreEl.innerText = highScore;

const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);

// lets create 1D array and after it convert into 2D array
let blocks = [];
let intervalId = null; // for snake
let timerIntervalId = null; // set time per second
// let snake=[
//     {x:1,y:3},
//     {x:1,y:4},
//     {x:1,y:5}
// ]
let snake = [{ x: 1, y: 3 }];
let direction = "right";

// lets create the food array for rendering
// here we get the random index of food where it render
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

// for(let i=0; i<rows*cols ; i++){
//     const block=document.createElement('div')
//     block.classList.add("block")
//     board.appendChild(block)
// }

// second way of do this thing and this shwo the box axis : x(rows,cols)

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${row}-${col}`;
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  // clear body
  // lets calculate the head
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  // firstly check what the direction
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    // alert("Game Over ! ");
    clearInterval(intervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none";
    GameOverModal.style.display = "flex";

    return;
  }

  // here the food logic
  /*
    the logic is when the food and head are reached at same coordinate
    then we  can say food will be consumed let do it  
  */
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    // let add one tell box when food consumed
    snake.unshift(head);

    // increase the score and display on screen
    score += 10;
    ScoreEl.innerText = score;

    if (score > highScore) {
      highScore = score;
      //   highScoreEl.innerText = highScore;
      localStorage.setItem("highScore", highScore.toString());
    }
  }

  // remove the tell of snake when it move any direction
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head); // add the element at first position
  snake.pop();

  snake.forEach((segment) => {
    // console.log(blocks[`${segment.x}-${segment.y}` ])
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

// when user click on start button then the game is started
startButton.addEventListener("click", () => {
  modal.style.display = "none";
  intervalId = setInterval(() => {
    render();
  }, 300);

  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split(":").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }

    time = `${min}:${sec}`;
    TimeEl.innerText = time;
  }, 1000);
});

restartButton.addEventListener("click", restartGame);

// create the function for restart the game

function restartGame() {
  clearInterval(intervalId);
  // clear the food from the blocks
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  // clear the head on can say snake form the box
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  // reset the score and time when game restart
  score = 0;
  time = "00:00";

  ScoreEl.innerText = score;
  TimeEl.innerText = time;
  highScoreEl.innerText = highScore;

  modal.style.display = "none";
  direction = "down";
  snake = [{ x: 1, y: 3 }];

  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  intervalId = setInterval(() => {
    render();
  }, 300);
}

/*
script.js:75 ArrowRight
script.js:75 ArrowUp
script.js:75 ArrowDown
script.js:75 ArrowLeft

*/

addEventListener("keydown", (event) => {
  // console.log(event.key)
  if (event.key == "ArrowUp") {
    direction = "up";
  } else if (event.key == "ArrowDown") {
    direction = "down";
  } else if (event.key == "ArrowRight") {
    direction = "right";
  } else if (event.key == "ArrowLeft") {
    direction = "left";
  }
});
