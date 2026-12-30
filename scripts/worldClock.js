
const chooseTimeZoneBtn = document.getElementById("chooseTimeZone")
const utcOffsetsDropdown = document.getElementById("utcOffsets")
const timeZoneTimeContainer = document.getElementById("otherTimeZoneTimeContainer")

function updateDateAndTime() {
    const dateNow = new Date();
    timeZoneTimeContainer.textContent = dateNow.toLocaleString("en-GB", {
        timeZone: utcOffsetsDropdown.value
    })
}

chooseTimeZoneBtn.addEventListener("click", () => {
    setInterval(updateDateAndTime, 1000)
})

