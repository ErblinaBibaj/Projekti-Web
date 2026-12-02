document.getElementById("loginForm").onsubmit = function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "test@gmail.com" && password === "12345") {
        alert("Login successful!");
        window.location.href = "home.html";
    } else {
        document.getElementById("message").innerHTML =
            "Invalid email or password!";
        document.getElementById("message").style.color = "red";
    }
};
