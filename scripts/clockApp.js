const hoursElement = document.getElementById("hours")
const minsElement = document.getElementById("mins")
const secondsElement = document.getElementById("seconds")
const dateElement = document.getElementById("date")

function updateDateAndTime() {
    const dateNow = new Date();
    hoursElement.textContent = String(dateNow.getHours()).padStart(2,"0")
    minsElement.textContent = String(dateNow.getMinutes()).padStart(2,"0")
    secondsElement.textContent = String(dateNow.getSeconds()).padStart(2,"0")

    dateElement.textContent = dateNow.toLocaleDateString(options={
        weekday: "long",
        month: "long"
    })
}

document.addEventListener("DOMContentLoaded", () => {
    setInterval(updateDateAndTime, 1000)
})

