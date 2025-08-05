let startTime, updatedTime, difference, timerInterval;
let running = false;
let laps = [];

const display = document.getElementById("display");
const lapsList = document.getElementById("laps");

function startStop() {
  if (!running) {
    startTime = new Date().getTime() - (difference || 0);
    timerInterval = setInterval(updateTime, 100);
    running = true;
  }
}

function updateTime() {
  updatedTime = new Date().getTime();
  difference = updatedTime - startTime;

  let hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  let minutes = Math.floor((difference / (1000 * 60)) % 60);
  let seconds = Math.floor((difference / 1000) % 60);

  display.textContent = 
    (hours < 10 ? "0" + hours : hours) + ":" + 
    (minutes < 10 ? "0" + minutes : minutes) + ":" + 
    (seconds < 10 ? "0" + seconds : seconds);
}

function pause() {
  clearInterval(timerInterval);
  running = false;
}

function reset() {
  clearInterval(timerInterval);
  display.textContent = "00:00:00";
  difference = 0;
  running = false;
  laps = [];
  lapsList.innerHTML = "";
}

function lap() {
  if (running) {
    const lapTime = display.textContent;
    laps.push(lapTime);
    const li = document.createElement("li");
    li.textContent = Lap ${laps.length}: ${lapTime};
    lapsList.appendChild(li);
  }
}