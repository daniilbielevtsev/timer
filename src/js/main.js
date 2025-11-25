const timerElement = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const messageElement = document.getElementById("message");
const progressBar = document.getElementById("progressBar");

let totalSeconds = 60 * 60;
let timerInterval;
let isRunning = false;
let halfTimeNotified = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

function updateTimer() {
  if (totalSeconds <= 0) {
    clearInterval(timerInterval);
    timerElement.textContent = "00:00";
    messageElement.textContent = "Час вийшов!";
    messageElement.style.display = "block";
    messageElement.style.backgroundColor = "rgba(244, 67, 54, 0.7)";
    startBtn.disabled = true;
    pauseBtn.disabled = true;
    return;
  }

  timerElement.textContent = formatTime(totalSeconds);

  const progress = (totalSeconds / (60 * 60)) * 100;
  progressBar.style.width = `${progress}%`;

  if (totalSeconds <= 30 * 60 && !halfTimeNotified) {
    messageElement.textContent = "Залишилось менше половини часу!";
    messageElement.style.display = "block";
    messageElement.style.backgroundColor = "rgba(255, 152, 0, 0.7)";
    halfTimeNotified = true;

    setTimeout(() => {
      messageElement.style.display = "none";
    }, 5000);
  }

  totalSeconds--;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timerInterval = setInterval(updateTimer, 1000);
    startBtn.disabled = true;
    pauseBtn.disabled = false;
  }
}

function pauseTimer() {
  if (isRunning) {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  totalSeconds = 60 * 60;
  halfTimeNotified = false;
  timerElement.textContent = formatTime(totalSeconds);
  progressBar.style.width = "100%";
  messageElement.style.display = "none";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

timerElement.textContent = formatTime(totalSeconds);
