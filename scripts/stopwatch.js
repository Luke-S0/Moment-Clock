let totalTimeElapsed = 0
let timeElapsed = 0
let paused = false
function updateStopwatch() {
    dateAtStart = Date.now()
    stopwatchInterval = setInterval(() => {
        timeElapsed=Date.now() - dateAtStart + totalTimeElapsed
        console.log(timeElapsed)
    }, 1000)
}

function pauseStopwatch() {
    totalTimeElapsed = timeElapsed
    clearInterval(stopwatchInterval)
}

function resumeStopwatch() {
    updateStopwatch()
}
updateStopwatch()