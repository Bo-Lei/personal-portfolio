let form = document.getElementById("contactForm");

// Check the form when submitted
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get the input values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    let result = document.getElementById("result");

    // Check for empty fields
    if (name == "" || email == "" || subject == "" || message == "") {

        result.textContent = "Please fill in all fields.";

    }

    // Check the email address
    else if (document.getElementById("email").validity.typeMismatch) {

        result.textContent = "Please enter a valid email address.";

    }

    else {

        result.textContent = "Form completed successfully.";

        form.reset();

    }

});