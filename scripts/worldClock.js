
const utcOffsetsDropdown = document.getElementById("utcOffsets")
const timeZoneTimeContainer = document.getElementById("otherTimeZoneTimeContainer")

function updateWorldClockDateAndTime() {
    const currentDate = new Date();
    try {
        timeZoneTimeContainer.textContent = currentDate.toLocaleString("en-GB", {
            timeZone: utcOffsetsDropdown.value
        })
    } catch (err) {
        console.error(err)
        timeZoneTimeContainer.textContent = "Please choose a time zone."
    }
}

utcOffsetsDropdown.addEventListener("change", () => {
    setInterval(updateWorldClockDateAndTime, 1000)
})