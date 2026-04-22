let defaultTime = 25 * 60;
let time = defaultTime;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const body = document.body;

// 🔥 Load mode
let savedMode = localStorage.getItem("mode") || "light";
body.classList.add(savedMode);

// Update display
function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// Start
function startTimer() {
  if (timerInterval !== null) return;

  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(timerInterval);
      alert("Time's up!");
    }
  }, 1000);
}

// Stop
function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

// Reset
function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  time = defaultTime;
  updateDisplay();
}

// 🔥 Set custom time
function setTime() {
  const input = document.getElementById("customTime").value;

  if (!input || input <= 0) return;

  clearInterval(timerInterval);
  timerInterval = null;

  defaultTime = input * 60;
  time = defaultTime;

  updateDisplay();
}

// 🌙 Toggle mode
function toggleMode() {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    localStorage.setItem("mode", "dark");
  } else {
    body.classList.replace("dark", "light");
    localStorage.setItem("mode", "light");
  }
}

// Init
updateDisplay();