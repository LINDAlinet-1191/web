const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    validateForm();
});

function validateForm() {
    let isValid = true;
    clearErrors();

    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        isValid = false;
    }

    if (!emailInput.value.includes("@")) {
        showError(emailInput, "Enter a valid email");
        isValid = false;
    }

    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
        isValid = false;
    }

    if (isValid) {
        successMsg.textContent = "Registration Successful!";
        form.reset();
    }
}

function showError(input, message) {
    const error = input.nextElementSibling;
    error.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });
    successMsg.textContent = "";
}
