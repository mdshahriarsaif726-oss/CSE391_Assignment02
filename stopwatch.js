// Stopwatch
let stopwatchValue = 0;
let stopwatchInterval = null;

const stopwatchDisplay = document.getElementById("stopwatch-display");

function startStopwatch() {
  if (stopwatchInterval !== null) {
    return;
  }

  stopwatchInterval = setInterval(function () {
    stopwatchValue += 3;
    if (stopwatchValue > 30) {
      stopwatchValue = 30;
    }
    stopwatchDisplay.textContent = stopwatchValue;

    if (stopwatchValue >= 30) {
      clearInterval(stopwatchInterval);
      stopwatchInterval = null;
    }
  }, 1000);
}

function stopStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
}

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = null;
  stopwatchValue = 0;
  stopwatchDisplay.textContent = stopwatchValue;
}

document.getElementById("start-btn").addEventListener("click", startStopwatch);
document.getElementById("stop-btn").addEventListener("click", stopStopwatch);
document.getElementById("reset-btn").addEventListener("click", resetStopwatch);