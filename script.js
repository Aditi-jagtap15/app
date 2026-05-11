document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get input values
  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    mobile: document.getElementById("mobile").value,
    course: document.getElementById("course").value
  };

  // Get existing users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Add new user
  users.push(user);

  // Save back to localStorage
  localStorage.setItem("users", JSON.stringify(users));

  // AJAX POST request
  const xhr = new XMLHttpRequest();
  xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = function () {
    if (xhr.status === 201) {
      alert("Registration successful!");

      // Reset form
      document.getElementById("registrationForm").reset();

      // Redirect to users page
      window.location.href = "users.html";
    } else {
      alert("Error while submitting data.");
    }
  };

  // Send data
  xhr.send(JSON.stringify(user));
});