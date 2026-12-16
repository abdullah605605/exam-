// Automatic boat selection

const params = new URLSearchParams(window.location.search);
const selectedBoat = params.get("boat");
const boatDropdown = document.getElementById("boat");

if (["boat1", "boat2", "boat3"].includes(selectedBoat)) {
    boatDropdown.value = selectedBoat;
}

// Demonstration form submission

const form = document.getElementById("inquiry-form");
const statusMessage = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    statusMessage.textContent =
        "Kiitos! Lomake on täytetty oikein. Tämä on testilomake, eikä viestiä lähetetty.";

    form.reset();

    if (["boat1", "boat2", "boat3"].includes(selectedBoat)) {
        boatDropdown.value = selectedBoat;
    }
});
