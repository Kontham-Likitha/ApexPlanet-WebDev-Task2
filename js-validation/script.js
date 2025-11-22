document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault(); // Stop form from submitting

    // Get input values
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    // Error message spans
    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");
    let successMsg = document.getElementById("successMsg");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    name.classList.remove("invalid");
    email.classList.remove("invalid");
    message.classList.remove("invalid");

    let isValid = true;

    // Validate Name
    if (name.value.trim() === "") {
        nameError.textContent = "Name is required";
        name.classList.add("invalid");
        isValid = false;
    }

    // Validate Email Format
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        email.classList.add("invalid");
        isValid = false;
    } 
    else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Enter a valid email";
        email.classList.add("invalid");
        isValid = false;
    }

    // Validate Message
    if (message.value.trim() === "") {
        messageError.textContent = "Message cannot be empty";
        message.classList.add("invalid");
        isValid = false;
    }

    // If all fields are valid
    if (isValid) {
        successMsg.textContent = "Form submitted successfully!";
        name.value = "";
        email.value = "";
        message.value = "";
    }

});

