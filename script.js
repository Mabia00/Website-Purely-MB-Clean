function toggleSide() {

    const container = document.getElementById("main-container");

    const fullName = document.querySelector(".fullname");

    const title = document.querySelector("h1");

    const subtitle = document.querySelector(".login-box p");

    const button = document.querySelector(".btn-sign");

    const link = document.querySelector(".create-link");

    const extraOptions = document.getElementById("extra-options");

    container.classList.toggle("active");

    if(container.classList.contains("active")){

        fullName.classList.remove("hidden");

        title.innerText = "Create Account";

        subtitle.innerText = "Create your new account";

        button.innerText = "Create Account";

        link.innerText = "Already have an account?";

        extraOptions.style.display = "none";

    } else {

        fullName.classList.add("hidden");

        title.innerText = "Log in";

        subtitle.innerText = "Or use your account";

        button.innerText = "Sign in";

        link.innerText = "Create your account";

        extraOptions.style.display = "flex";
    }
}

function login() {

    const email = document.querySelector('input[type="email"]').value;
    const senha = document.querySelector('input[type="password"]').value;

    if(email === "" || senha === "") {

        alert("Preencha todos os campos!");
        return;
    }

    window.location.href = "home.html";
}