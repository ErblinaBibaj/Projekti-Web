document.getElementById("registerForm").onsubmit = function(e) {
    e.preventDefault();

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (password === confirm) {
        alert("Registration successful!");
        window.location.href = "home.html";
    } else {
        document.getElementById("message").innerHTML =
            "Passwords do not match!";
        document.getElementById("message").style.color = "red";
    }
};

