document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const name = document.getElementById("name").value;
            const message = document.getElementById("formMessage");

            message.textContent =
                "Thank you, " + name + "! Your message is ready.";

            form.reset();
        });
    }

});