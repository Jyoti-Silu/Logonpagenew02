// ==========================
// PAGE SWITCHING
// ==========================
function showSignup() {
    document.getElementById("signupPage").classList.remove("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("homePage").classList.add("hidden");
}

function showLogin() {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("homePage").classList.add("hidden");
}

// ==========================
// SIGNUP FUNCTION
// ==========================
function signup() {
    let name = document.getElementById("signupName").value.trim();
    let email = document.getElementById("signupEmail").value.trim();
    let password = document.getElementById("signupPassword").value;
    let confirmPassword = document.getElementById("signupConfirm").value;
    let error = document.getElementById("signupError");

    error.innerText = "";

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        error.innerText = "All fields are required";
        return;
    }

    if (!validateEmail(email)) {
        error.innerText = "Invalid email format";
        return;
    }

    if (password.length < 6) {
        error.innerText = "Password must be at least 6 characters";
        return;
    }

    if (password !== confirmPassword) {
        error.innerText = "Passwords do not match";
        return;
    }

    // Check if user already exists
    let existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === email) {
        error.innerText = "Email already registered";
        return;
    }

    // Save user
    let userData = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(userData));

    alert("Signup successful!");
    showLogin();
}

// ==========================
// LOGIN FUNCTION
// ==========================
function login() {
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;
    let error = document.getElementById("loginError");

    error.innerText = "";

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        error.innerText = "No user found. Please signup first.";
        return;
    }

    if (storedUser.email !== email || storedUser.password !== password) {
        error.innerText = "Invalid email or password";
        return;
    }

    // Save login state
    localStorage.setItem("isLoggedIn", "true");

    showHome();
}

// ==========================
// HOME (PROTECTED PAGE)
// ==========================
function showHome() {
    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
        showLogin();
        return;
    }

    let user = JSON.parse(localStorage.getItem("user"));

    document.getElementById("homePage").classList.remove("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("signupPage").classList.add("hidden");

    document.getElementById("welcomeText").innerText =
        `Welcome, ${user.name} (${user.email})`;
}

// ==========================
// LOGOUT FUNCTION
// ==========================
function logout() {
    localStorage.removeItem("isLoggedIn");
    showLogin();
}

// ==========================
// EMAIL VALIDATION
// ==========================
function validateEmail(email) {
    let regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    return regex.test(email);
}

// ==========================
// AUTO LOGIN CHECK (ON LOAD)
// ==========================
window.onload = function () {
    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        showHome();
    } else {
        showLogin();
    }
};