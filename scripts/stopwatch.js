let totalTimeElapsed = 0
let timeElapsed = 0
let paused = false
let isStopwatchRunning = false

const stopwatchHours = document.getElementById("hours-stopwatch")
const stopwatchMins = document.getElementById("minutes-stopwatch")
const stopwatchSeconds = document.getElementById("seconds-stopwatch")

const startStopBtn = document.getElementById("start-stop")
const pauseResumeBtn = document.getElementById("pause-resume")

function updateStopwatch() {
    dateAtStart = Date.now()
    stopwatchInterval = setInterval(() => {
        timeElapsed=Date.now() - dateAtStart + totalTimeElapsed
        timeElapsedSeconds = Math.floor(timeElapsed / 1000)
        timeElapsedMinutes = timeElapsedSeconds % 60
        timeElapsedHours = timeElapsedHours % 60

        timeElapsedMinutes -= (timeElapsedHours * 60)
        timeElapsedSeconds -= (timeElapsedMinutes * 60)
        stopwatchHours.textContent = timeElapsedHours
        stopwatchMins.textContent = timeElapsedMinutes
        stopwatchSeconds.textContent = timeElapsedSeconds
    }, 1000)
}

function pauseStopwatch() {
    totalTimeElapsed = timeElapsed
    paused = true
    clearInterval(stopwatchInterval)
}

function resumeStopwatch() {
    if (!isStopwatchRunning) {
        isStopwatchRunning = true
    }
    updateStopwatch()
}

function endStopwatch() {
    clearInterval(stopwatchInterval)
    totalTimeElapsed = timeElapsed = 0
    paused = false
    isStopwatchRunning = false
    stopwatchSeconds.textContent = 0
}



startStopBtn.addEventListener("click", () => {
    if (!isStopwatchRunning) {
        resumeStopwatch()
    }
    else {
        endStopwatch()
    }
})

pauseResumeBtn.addEventListener("click", () => {
    if (!paused) {
        pauseStopwatch()
    }
    else {
        resumeStopwatch()
    }
})