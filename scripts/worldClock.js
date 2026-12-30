
const utcOffsetsDropdown = document.getElementById("utcOffsets")
const timeZoneTimeContainer = document.getElementById("otherTimeZoneTimeContainer")

function updateWorldClockDateAndTime() {
    const currentDate = new Date();
    timeZoneTimeContainer.textContent = currentDate.toLocaleString("en-GB", {
        timeZone: utcOffsetsDropdown.value
    })
}

utcOffsetsDropdown.addEventListener("change", () => {
    setInterval(updateWorldClockDateAndTime, 1000)
})

