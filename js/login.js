document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let isValid = true;
  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  if (email === "") {
    document.getElementById("emailError").textContent = "Email is required!";
    isValid = false;
  }
  if (password === "") {
    document.getElementById("passwordError").textContent =
      "Password is required!";
    isValid = false;
  }
  if (isValid) {
    alert("Login Successful");
    document.getElementById("loginForm").reset();
  }
});
