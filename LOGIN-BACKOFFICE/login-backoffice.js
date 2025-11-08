const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();


    const validEmail = "sonounadmin@prova.com";
    const validPassword = "000000";

    if (email === validEmail && password === validPassword) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "../BACKOFFICE/backoffice.html";
    } else {
        alert("Email o password non corrette!");
    }
});
