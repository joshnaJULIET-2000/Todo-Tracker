function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "student" && pass === "1234") {
    window.location.href = "study-todo.html";
  } else {
    alert("Invalid username or password!\nTry: student / 1234");
  }
}
