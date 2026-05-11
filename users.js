const users = JSON.parse(localStorage.getItem("users")) || [];
const tableBody = document.getElementById("userTableBody");

users.forEach(user => {
  const row = `
    <tr>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.mobile}</td>
      <td>${user.course}</td>
    </tr>
  `;
  tableBody.innerHTML += row;
});