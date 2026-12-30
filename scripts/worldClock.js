
const chooseTimeZoneBtn = document.getElementById("chooseTimeZone")
const utcOffsetsDropdown = document.getElementById("utcOffsets")
const timeZoneTimeContainer = document.getElementById("otherTimeZoneTimeContainer")

function updateWorldClockDateAndTime() {
    const currentDate = new Date();
    timeZoneTimeContainer.textContent = currentDate.toLocaleString("en-GB", {
        timeZone: utcOffsetsDropdown.value
    })
}

chooseTimeZoneBtn.addEventListener("click", () => {
    setInterval(updateWorldClockDateAndTime, 1000)
})

