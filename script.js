function checkStrength() {
    let password = document.getElementById("password").value;
    let strengthText = document.getElementById("strength");
    let suggestions = document.getElementById("suggestions");

    let strength = 0;
    suggestions.innerHTML = "";

    if (password.length >= 8) {
        strength++;
    } else {
        suggestions.innerHTML += "<li>Use at least 8 characters</li>";
    }

    if (/[A-Z]/.test(password)) {
        strength++;
    } else {
        suggestions.innerHTML += "<li>Add uppercase letters</li>";
    }

    if (/[a-z]/.test(password)) {
        strength++;
    } else {
        suggestions.innerHTML += "<li>Add lowercase letters</li>";
    }

    if (/[0-9]/.test(password)) {
        strength++;
    } else {
        suggestions.innerHTML += "<li>Add numbers</li>";
    }

    if (/[@$!%*?&]/.test(password)) {
        strength++;
    } else {
        suggestions.innerHTML += "<li>Add special characters</li>";
    }

    if (strength <= 2) {
        strengthText.innerHTML = "Weak";
        strengthText.style.color = "red";
    } else if (strength <= 4) {
        strengthText.innerHTML = "Medium";
        strengthText.style.color = "orange";
    } else {
        strengthText.innerHTML = "Strong";
        strengthText.style.color = "green";
    }
}