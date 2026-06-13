const USERNAME = "shohrux";
const PASSWORD = "SRX2026";

const loginBtn = document.getElementById("loginBtn");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");
const loginScreen = document.getElementById("loginScreen");
const error = document.getElementById("error");

loginBtn.addEventListener("click", () => {
    const login = loginInput.value.trim();
    const password = passwordInput.value.trim();

    if (login === USERNAME && password === PASSWORD) {
        loginScreen.style.display = "none";
    } else {
        error.textContent = "Login yoki parol noto'g'ri!";
    }
});

passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        loginBtn.click();
    }
});