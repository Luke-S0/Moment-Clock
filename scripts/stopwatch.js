let totalTimeElapsed = 0
let timeElapsed = 0
let paused = false
let isStopwatchRunning = false

const stopwatchHours = document.getElementById("hours-stopwatch")
const stopwatchMins = document.getElementById("mins-stopwatch")
const stopwatchSeconds = document.getElementById("seconds-stopwatch")

const startStopBtn = document.getElementById("start-stop")
const pauseResumeBtn = document.getElementById("pause-resume")

function updateStopwatch() {
    dateAtStart = Date.now()
    stopwatchInterval = setInterval(() => {
        timeElapsed=Date.now() - dateAtStart + totalTimeElapsed
        let timeElapsedSeconds = Math.floor(timeElapsed / 1000)
        let timeElapsedMinutes = Math.floor(timeElapsedSeconds / 60)
        let timeElapsedHours = Math.floor(timeElapsedSeconds / 3600)

        timeElapsedMinutes -= (timeElapsedHours * 60)
        timeElapsedSeconds -= (timeElapsedMinutes * 60)
        stopwatchHours.textContent = String(timeElapsedHours).padStart(2,"0")
        stopwatchMins.textContent = String(timeElapsedMinutes).padStart(2,"0")
        stopwatchSeconds.textContent = String(timeElapsedSeconds).padStart(2,"0")
    }, 1000)
}

function pauseStopwatch() {
    pauseResumeBtn.textContent = "Resume"
    /* stopwatch logic */
    totalTimeElapsed = timeElapsed
    paused = true
    clearInterval(stopwatchInterval)
}

function resumeStopwatch() {
    pauseResumeBtn.textContent = "Pause"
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
    stopwatchHours.textContent = stopwatchMins.textContent = stopwatchSeconds.textContent = "00"
    pauseResumeBtn.hidden = true
    startStopBtn.textContent = "Start"
}



startStopBtn.addEventListener("click", () => {
    if (!isStopwatchRunning) {
        startStopBtn.textContent = "Stop"
        pauseResumeBtn.hidden = false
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