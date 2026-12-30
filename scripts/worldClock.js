
const chooseTimeZoneBtn = document.getElementById("chooseTimeZone")
const utcOffsetsDropdown = document.getElementById("utcOffsets")
const timeZoneTimeContainer = document.getElementById("otherTimeZoneTimeContainer")

function updateDateAndTime() {
    const dateNow = new Date();
    timeZoneTimeContainer.textContent = Date.toLocaleString("", {
        timeZone: utcOffsetsDropdown.value
    })
}

chooseTimeZoneBtn.addEventListener("DOMContentLoaded", () => {
    setInterval(updateDateAndTime, 1000)
})

