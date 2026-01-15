document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("cpassword").value;

    let isValid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("cpasswordError").textContent = "";

    if (name.length < 3) {
        document.getElementById("nameError").textContent = "Name must be at least 3 characters";
        isValid = false;
    }

    if (!email.includes("@")) {
        document.getElementById("emailError").textContent = "Invalid email address";
        isValid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").textContent = "Password must be at least 6 characters";
        isValid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("cpasswordError").textContent = "Passwords do not match";
        isValid = false;
    }

    if (isValid) {
        alert("Registration Successful!");
        document.getElementById("registerForm").reset();
    }
});
