function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");

  if (!email || !password) {
    msg.style.color = "red";
    msg.textContent = "Email and Password cannot be blank!";
    return;
  }

  // store login status
  localStorage.setItem("isLoggedIn", "true");

  msg.style.color = "green";
  msg.textContent = "Login successful! Redirecting...";

  setTimeout(() => {
    window.location.href = "car.html";
  }, 1000);
}