var mode = "signin";
var data = []

function openLogin() {
    document.getElementById("backdrop").style.display = "flex";
}

function closeLogin() {
    document.getElementById("backdrop").style.display = "none";
}

function showPassword() {

    var password = document.getElementById("password");
    var show = document.getElementById("show");

    if (password.type == "password") {
        password.type = "text";
        show.innerHTML = "hide";
    }
    else {
        password.type = "password";
        show.innerHTML = "show";
    }
}

function changeMode() {

    if (mode == "signin") {

        mode = "signup";

        document.getElementById("nameBox").style.display = "block";

        document.getElementById("title").innerHTML =
            "Create your account";

        document.getElementById("lead").innerHTML =
            "Join free to save your progress and unlock your courses.";

        document.getElementById("submit").innerHTML =
            "Create account";

        document.getElementById("forgot").style.display = "none";

        document.getElementById("switchText").innerHTML =
            "Already a member?";

        document.getElementById("switch").innerHTML = "Sign in";

    }
    else {

        mode = "signin";

        document.getElementById("nameBox").style.display = "none";

        document.getElementById("title").innerHTML =
            "Welcome back!";

        document.getElementById("lead").innerHTML =
            "Sign in to open your courses, track your progress and continue learning.";

        document.getElementById("submit").innerHTML =
            "Sign in";

        document.getElementById("forgot").style.display = "block";

        document.getElementById("switchText").innerHTML =
            "New to Code and Debug?";

        document.getElementById("switch").innerHTML =
            "Create an account";

    }

    // document.getElementById("status").innerHTML = "";

}

function submitForm(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    var nameValidity = true;
    var emailValidity = true;
    var passwordValidity = true;

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    // document.getElementById("status").innerHTML = "";


    if (mode == "signup" && name.trim().length < 4) {

        document.getElementById("nameError").innerHTML =
            "Enter your name.";

        nameValidity = false;
    }


    if (email == "" || !email.includes("@") || !email.includes(".")) {

        document.getElementById("emailError").innerHTML =
            "Enter a valid email address.";

        emailValidity = false;
    } else {data.push(email)}


    if (mode == "signin" && password.length < 8) {

        document.getElementById("passwordError").innerHTML =
            "Use at least 8 characters.";

        passwordValidity = false;
    }
    else if (mode == "signin" && password == "") {

        document.getElementById("passwordError").innerHTML =
            "Enter your password.";

        passwordValidity = false;
    } else {data.push(password)}


    if (nameValidity && emailValidity && passwordValidity) {

        if (mode == "signup") {

            document.getElementById("trueStatus").innerHTML =
                "Account created. Welcome aboard!";

        }
        else if (mode == "signin" && data.includes(email) && data.includes(password)) {

            document.getElementById("trueStatus").innerHTML =
                "Signed in. Taking you to your courses...";
            setTimeout(function goToPage() {
                window.location.href = "home.html";
            }, Math.floor(Math.random() * 1000) + 1000);
        } else {

            document.getElementById("falseStatus").innerHTML =
                "Incorrect email or password.";}

    }

}


// Forgot password

function forgotPassword() {

    var email = document.getElementById("email").value;

    if (email == "" || !email.includes("@") || !email.includes(".")) {

        document.getElementById("emailError").innerHTML =
            "Enter your email first.";

    }
    else {

        document.getElementById("emailError").innerHTML = "";

        document.getElementById("status").innerHTML =
            "If this email has an account, a reset link is on its way.";

    }

}
