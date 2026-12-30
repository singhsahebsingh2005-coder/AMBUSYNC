const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

togglePassword.addEventListener("click", () => {
  const isHidden = password.type === "password";

  password.type = isHidden ? "text" : "password";
  togglePassword.setAttribute(
    "aria-label",
    isHidden ? "Hide password" : "Show password",
  );
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const passwordValue = password.value;

  if (!email || !passwordValue) {
    message.textContent = "Please complete all fields.";
    return;
  }

  message.textContent =
    "Login interface is working! Authentication will be connected to the backend later.";
});

document.getElementById("forgotPassword").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent =
    "Password recovery will be available after backend integration.";
});

document.getElementById("signupLink").addEventListener("click", (event) => {
  event.preventDefault();
  message.textContent = "Customer registration page will be developed next.";
});
