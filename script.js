function validateForm() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;

    if (username == "") {
        alert("Username should not be empty");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    if (password != confirmPassword) {
        alert("Passwords do not match");
        return false;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Invalid email");
        return false;
    }

    if (mobile.length != 10) {
        alert("Mobile number must be 10 digits");
        return false;
    }

    alert("Registration Successful");
    return true;
}
