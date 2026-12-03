
const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

const successMessage = document.getElementById("successMessage");

const registerBox = document.getElementById("registerBox");
const otpBox = document.getElementById("otpBox");

const otpInput = document.getElementById("otp");
const otpForm = document.getElementById("otpForm");
const otpError = document.getElementById("otpError");
const otpSuccess = document.getElementById("otpSuccess");

const backButton = document.getElementById("backButton");

// Validation helper
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
}

function showValid(input, errorElement) {
    errorElement.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
}

// Name validation
function validateName() {
    const name = nameInput.value.trim();

    if (!/^[a-zA-Z ]{2,50}$/.test(name)) {
        showError(nameInput, nameError, "Enter a valid name.");
        return false;
    }

    showValid(nameInput, nameError);
    return true;
}

// Email validation
function validateEmail() {
    const email = emailInput.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(emailInput, emailError,
            "Enter a valid email address.");
        return false;
    }

    showValid(emailInput, emailError);
    return true;
}

// Password validation
function validatePassword() {
    const password = passwordInput.value;

    if (
        password.length < 8 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[^A-Za-z0-9]/.test(password)
    ) {
        showError(
            passwordInput,
            passwordError,
            "Use 8+ characters, uppercase, lowercase, number and symbol."
        );
        return false;
    }

    showValid(passwordInput, passwordError);
    return true;
}

// Confirm password validation
function validateConfirmPassword() {
    if (
        confirmPasswordInput.value === "" ||
        confirmPasswordInput.value !== passwordInput.value
    ) {
        showError(
            confirmPasswordInput,
            confirmError,
            "Passwords do not match."
        );
        return false;
    }

    showValid(confirmPasswordInput, confirmError);
    return true;
}

// Real-time validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", () => {
    validatePassword();

    if (confirmPasswordInput.value !== "") {
        validateConfirmPassword();
    }
});
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

// Registration form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    successMessage.textContent = "";

    const isValid =
        validateName() &&
        validateEmail() &&
        validatePassword() &&
        validateConfirmPassword();

    if (!isValid) {
        return;
    }

    registerBox.classList.add("hidden");
    otpBox.classList.remove("hidden");

    otpInput.focus();
});

// OTP: Allow only numbers
otpInput.addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 6);

    otpError.textContent = "";
    otpInput.classList.remove("invalid");
});

// OTP verification
// Demo OTP: 123456
// Replace with the supplied local verification service for final integration.

otpForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const otp = otpInput.value.trim();

    otpError.textContent = "";
    otpSuccess.textContent = "";

    if (!/^[0-9]{6}$/.test(otp)) {
        otpError.textContent = "Please enter a valid 6-digit OTP.";
        otpInput.classList.add("invalid");
        return;
    }

    if (otp === "123456") {
        otpSuccess.textContent =
            "OTP verified successfully! Registration completed.";

        otpInput.classList.remove("invalid");
        otpInput.classList.add("valid");
    } else {
        otpError.textContent = "Invalid OTP. Please try again.";
        otpInput.classList.add("invalid");
    }
});

// Back to registration
backButton.addEventListener("click", function() {
    otpBox.classList.add("hidden");
    registerBox.classList.remove("hidden");

    otpForm.reset();
    otpError.textContent = "";
    otpSuccess.textContent = "";
});
