// Switch between login & register
const registerBox = document.getElementById("register-box");
const loginBox = document.getElementById("login-box");
const securePage = document.getElementById("secure-page");
const userNameSpan = document.getElementById("user-name");

document.getElementById("go-login").addEventListener("click", () => {
  registerBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
});

document.getElementById("go-register").addEventListener("click", () => {
  loginBox.classList.add("hidden");
  registerBox.classList.remove("hidden");
});

// Handle Registration
document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (localStorage.getItem(username)) {
    alert("Username already exists! Try logging in.");
  } else {
    localStorage.setItem(username, password); // ⚠ (For demo only, not secure)
    alert("Registration successful! You can now log in.");
    registerBox.classList.add("hidden");
    loginBox.classList.remove("hidden");
  }
});

// Handle Login
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  const storedPass = localStorage.getItem(username);

  if (storedPass && storedPass === password) {
    // Successful login
    userNameSpan.textContent = username;
    loginBox.classList.add("hidden");
    securePage.classList.remove("hidden");
    sessionStorage.setItem("loggedInUser", username); // temporary session
  } else {
    alert("Invalid username or password.");
  }
});

// Handle Logout
document.getElementById("logout-btn").addEventListener("click", () => {
  sessionStorage.removeItem("loggedInUser");
  securePage.classList.add("hidden");
  loginBox.classList.remove("hidden");
});