
isStopwatchRunning = false
elapsed = 0

function startStopwatch() {
    isStopwatchRunning = true
    updateStopwatch()
}

function updateStopwatch() {
    timeAtStart = Date.now()
    setInterval(() => {
        diff = Date.now() - timeAtStart
        elapsed = diff
        console.log(elapsed)
    }, 1000);
}

startStopwatch()