let startTime = 0;
let elapsed = 0;
let timerInterval;
const timeDisplay = document.getElementById("time");
const lapList = document.getElementById("lapList");

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${minutes}:${seconds}.${centiseconds}`;
}

function startTimer() {
  startTime = Date.now() - elapsed;
  timerInterval = setInterval(() => {
    elapsed = Date.now() - startTime;
    timeDisplay.textContent = formatTime(elapsed);
  }, 10);
}

function pauseTimer() {
  clearInterval(timerInterval);
}

function resetTimer() {
  clearInterval(timerInterval);
  elapsed = 0;
  timeDisplay.textContent = "00:00.00";
  lapList.innerHTML = "";
}

function recordLap() {
  if (elapsed === 0) return;
  const li = document.createElement("li");
  li.innerHTML = `<span>Lap ${lapList.children.length + 1}</span><span>${formatTime(elapsed)}</span>`;
  lapList.prepend(li);
}

document.getElementById("start").addEventListener("click", () => {
  startTimer();
});

document.getElementById("pause").addEventListener("click", () => {
  pauseTimer();
});

document.getElementById("reset").addEventListener("click", () => {
  resetTimer();
});

document.getElementById("lap").addEventListener("click", () => {
  recordLap();
});
