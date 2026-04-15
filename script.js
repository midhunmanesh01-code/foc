// ===== HELPER FUNCTION =====
// Clears error messages and removes red border
function clearError(fieldId, errorId) {
    document.getElementById(errorId).innerText = "";
    document.getElementById(fieldId).classList.remove("invalid");
}

// Sets error message and adds red border
function showError(fieldId, errorId, message) {
    document.getElementById(errorId).innerText = message;
    document.getElementById(fieldId).classList.add("invalid");
}

// ===== MAIN VALIDATION FUNCTION =====
function validateForm() {
    let valid = true;

    // ===== 1. VALIDATE NAME =====
    // Name should only have letters (A-Z, a-z), no numbers or special characters
    let name = document.getElementById("name").value;
    let namePattern = /^[A-Za-z]+$/; // Pattern: letters only

    if (name === "" || !namePattern.test(name)) {
        showError("name", "nameError", "Enter valid name");
        valid = false;
    } else {
        clearError("name", "nameError");
    }

    // ===== 2. VALIDATE EMAIL =====
    // Email format: something@something.com
    let email = document.getElementById("email").value;
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/; // Pattern: text@text.letters

    if (!emailPattern.test(email)) {
        showError("email", "emailError", "Enter valid email");
        valid = false;
    } else {
        clearError("email", "emailError");
    }

    // ===== 3. VALIDATE PASSWORD =====
    // Password must be: at least 8 characters + 1 uppercase letter + 1 number
    let password = document.getElementById("password").value;
    let hasUpperCase = /[A-Z]/.test(password); // Check for uppercase (A-Z)
    let hasNumber = /[0-9]/.test(password);    // Check for number (0-9)
    let isLongEnough = password.length >= 8;   // At least 8 characters

    if (isLongEnough === false || hasUpperCase === false || hasNumber === false) {
        showError("password", "passError", "Password not strong (need 8+ chars, 1 uppercase, 1 number)");
        valid = false;
    } else {
        clearError("password", "passError");
    }

    // ===== 4. VALIDATE CONFIRM PASSWORD =====
    // Passwords must match
    let confirmPassword = document.getElementById("confirm").value;

    if (password !== confirmPassword) {
        showError("confirm", "confirmError", "Passwords do not match");
        valid = false;
    } else {
        clearError("confirm", "confirmError");
    }

    // ===== 5. VALIDATE PHONE =====
    // Phone must have exactly 10 digits (0-9)
    let phone = document.getElementById("phone").value;
    let isValidPhone = /^[0-9]{10}$/.test(phone); // Pattern: 10 numbers

    if (!isValidPhone) {
        showError("phone", "phoneError", "Enter 10 digit phone number");
        valid = false;
    } else {
        clearError("phone", "phoneError");
    }

    // ===== 6. VALIDATE AGE =====
    // Age must be between 18 and 60
    let age = document.getElementById("age").value;

    if (age < 18 || age > 60) {
        showError("age", "ageError", "Age must be between 18-60");
        valid = false;
    } else {
        clearError("age", "ageError");
    }

    // ===== 7. VALIDATE GENDER =====
    // User must select either Male or Female
    let genderOptions = document.getElementsByName("gender");
    let genderSelected = false;

    // Loop through all gender radio buttons
    for (let i = 0; i < genderOptions.length; i++) {
        if (genderOptions[i].checked) {
            genderSelected = true;
            break; // Stop checking once we find one selected
        }
    }

    if (!genderSelected) {
        document.getElementById("genderError").innerText = "Select gender";
        valid = false;
    } else {
        document.getElementById("genderError").innerText = "";
    }

    // ===== 8. VALIDATE HOBBIES =====
    // User must select at least one hobby
    let hobbyOptions = document.getElementsByName("hobby");
    let hobbySelected = false;

    // Loop through all hobby checkboxes
    for (let i = 0; i < hobbyOptions.length; i++) {
        if (hobbyOptions[i].checked) {
            hobbySelected = true;
            break; // Stop checking once we find one selected
        }
    }

    if (!hobbySelected) {
        document.getElementById("hobbyError").innerText = "Select at least one hobby";
        valid = false;
    } else {
        document.getElementById("hobbyError").innerText = "";
    }

    // ===== 9. SHOW SUCCESS MESSAGE =====
    // If all validations passed, show success message
    if (valid) {
        document.getElementById("success").innerText = "✓ Form submitted successfully!";
    }

    return valid;
}