document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if (email === "ananayangajanthan80@gmail.com" && password === "Anan") {
        sessionStorage.setItem("loggedIn", "true");
        window.location.href = "success.html";
    } else {
        document.getElementById("errorMessage").textContent = "Invalid email or password.";
    }
});
// Show/Hide Password Toggle
document.getElementById("togglePassword").addEventListener("click", function() { 
    let  passwordField = document.getElementById("password");
    passwordField.type = passwordField.type === "password" ? "text" : "password";
});