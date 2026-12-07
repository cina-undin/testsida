
//Hitta knappen
const menuButton = document.querySelector(".menu-button");


//Lyssna på klicket
if (menuButton) {
    menuButton.addEventListener("click", function (){ //funktion tar inte emot något
        console.log("knappen klickad");
    });
}

const name = document.querySelector("#name");
const nameError = document.querySelector("#name-error");
const email = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const countInput = document.querySelector("#count");
const countError = document.querySelector("#count-error");
const confirmation = document.querySelector("#confirmation");

//Formulär
const form = document.querySelector("#booking-form");
if (form) {
    form.addEventListener("submit", function (event) {
        //Formuläret postas
        
        event.preventDefault();
        let allok = true;

        if (name.value.trim() === "") {
            nameError.hidden = false;
            name.setAttribute("aria-invalid", "true");
            allok = false;
        } else {
            nameError.hidden = true;
            name.removeAttribute("aria-invalid");
        }

        if (email.value.includes("@")) {
            emailError.hidden = true;
            email.removeAttribute("aria-invalid");
        } else {
            emailError.hidden = false;
            email.setAttribute("aria-invalid", "true");
            allok = false;
        }

        const count = Number(countInput.value);
        if (countInput.value !== "" && count >= 1 && count <= 7) {
            countError.hidden = true;
            countInput.removeAttribute("aria-invalid");
        } else {
            countError.hidden = false;
            countInput.setAttribute("aria-invalid", "true");
            allok = false;
        }

        if (allok) {
            confirmation.textContent =
                "Tack " +
                name.value.trim() +
                "! Vi hör av oss till " +
                email.value +
                " och bekräftar tiden.";
        } else {
            confirmation.textContent = "";
        }

        console.log("Skickat");
    });
}