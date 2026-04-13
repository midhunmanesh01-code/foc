function validateForm() {

    let valid = true;

    // Name
    let name = document.getElementById("name").value;
    let namePattern = /^[A-Za-z]+$/;

    if (name === "" || !namePattern.test(name)) {
        document.getElementById("nameError").innerText = "Enter valid name";
        document.getElementById("name").classList.add("invalid");
        valid = false;
    } else {
        document.getElementById("nameError").innerText = "";
    }

    // Email
    let email = document.getElementById("email").value;
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    // Password
    let password = document.getElementById("password").value;

    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
        document.getElementById("passError").innerText = "Password not strong";
        valid = false;
    } else {
        document.getElementById("passError").innerText = "";
    }

    // Confirm Password
    let confirm = document.getElementById("confirm").value;

    if (password !== confirm) {
        document.getElementById("confirmError").innerText = "Passwords do not match";
        valid = false;
    } else {
        document.getElementById("confirmError").innerText = "";
    }

    // Phone
    let phone = document.getElementById("phone").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").innerText = "Enter 10 digit phone";
        valid = false;
    } else {
        document.getElementById("phoneError").innerText = "";
    }

    // Age
    let age = document.getElementById("age").value;

    if (age < 18 || age > 60) {
        document.getElementById("ageError").innerText = "Age must be 18-60";
        valid = false;
    } else {
        document.getElementById("ageError").innerText = "";
    }

    // Gender
    let gender = document.getElementsByName("gender");
    let selected = false;

    for (let i = 0; i < gender.length; i++) {
        if (gender[i].checked) {
            selected = true;
        }
    }

    if (!selected) {
        document.getElementById("genderError").innerText = "Select gender";
        valid = false;
    } else {
        document.getElementById("genderError").innerText = "";
    }

    // Hobbies
    let hobbies = document.getElementsByName("hobby");
    let checked = false;

    for (let i = 0; i < hobbies.length; i++) {
        if (hobbies[i].checked) {
            checked = true;
        }
    }

    if (!checked) {
        document.getElementById("hobbyError").innerText = "Select at least one hobby";
        valid = false;
    } else {
        document.getElementById("hobbyError").innerText = "";
    }

    // Success
    if (valid) {
        document.getElementById("success").innerText = "Form submitted successfully!";
    }

    return valid;
}