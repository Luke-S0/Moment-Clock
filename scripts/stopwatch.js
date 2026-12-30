let totalTimeElapsed = 0
let timeElapsed = 0
let paused = false
let isStopwatchRunning = false
let lapsNumber = 0

const stopwatchHours = document.getElementById("hours-stopwatch")
const stopwatchMins = document.getElementById("mins-stopwatch")
const stopwatchSeconds = document.getElementById("seconds-stopwatch")

const startStopBtn = document.getElementById("start-stop")
const pauseResumeBtn = document.getElementById("pause-resume")
const lapBtn = document.getElementById("add-lap")

const lapsContainer = document.getElementById("lapsContainer")

function formatTime(elapsed) {
    let timeElapsedSeconds = Math.floor(timeElapsed / 1000)
    let timeElapsedMinutes = Math.floor(timeElapsedSeconds / 60)
    let timeElapsedHours = Math.floor(timeElapsedSeconds / 3600)

    timeElapsedMinutes -= (timeElapsedHours * 60)
    timeElapsedSeconds -= (timeElapsedMinutes * 60)

    return {
        hours: timeElapsedHours,
        mins: timeElapsedMinutes,
        secs: timeElapsedSeconds
    }
}

function updateStopwatch() {
    dateAtStart = Date.now()
    stopwatchInterval = setInterval(() => {
        timeElapsed=Date.now() - dateAtStart + totalTimeElapsed

        let formattedTimeElapsed = formatTime(timeElapsed)
        
        stopwatchHours.textContent = String(formattedTimeElapsed.hours).padStart(2,"0")
        stopwatchMins.textContent = String(formattedTimeElapsed.mins).padStart(2,"0")
        stopwatchSeconds.textContent = String(formattedTimeElapsed.secs).padStart(2,"0")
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
    paused = false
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

function createLap() {
    lapsNumber ++
    let lapTime = formatTime(timeElapsed)
    let lapElement = document.createElement("p")
    lapElement.textContent = `Lap ${lapsNumber} - ${lapTime.hours}:${lapTime.mins}:${lapTime.secs}`
    lapsContainer.appendChild(lapElement)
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

lapBtn.addEventListener("click", () => {
    createLap()
})