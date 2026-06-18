const API_URL = "http://localhost:3000/users";

async function fetchUsers() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("failed fetching users");
    }

    const users = await response.json();
    renderUsers(users);
  } catch (error) {
    console.error("error on fetch users:", error);
  }
}

function renderUsers(users) {
  const tbody = document.querySelector(".student-list");
  tbody.innerHTML = "";

  users.forEach((user) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.id}</td>
      <td>
        <button class="edit-btn" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">
          Edit
        </button>
        <button class="delete-btn" onclick="deleteUser(${user.id})">
          Delete
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

document
  .getElementById("student-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Invalid email address");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      const result = await response.json();

      if (response.status === 409) {
        alert(result.message);
        return;
      }

      if (response.status === 400) {
        alert(result.message);
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to add user");
      }

      document.getElementById("student-form").reset();

      fetchUsers();
    } catch (error) {
      console.error("Error adding user:", error);
    }
  });

async function deleteUser(id) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete user");
    }

    fetchUsers();
  } catch (error) {
    console.error("Error deleting user:", error);
  }
}

async function editUser(id, currentName, currentEmail) {
  const newName = prompt("Edit Name:", currentName);

  if (newName === null) return;

  const newEmail = prompt("Edit Email:", currentEmail);

  if (newEmail === null) return;

  if (!newName.trim() || !newEmail.trim()) {
    alert("Name and Email are required");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(newEmail)) {
    alert("Invalid email address");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newName.trim(),
        email: newEmail.trim(),
      }),
    });

    const result = await response.json();

    if (response.status === 409) {
      alert(result.message);
      return;
    }

    if (response.status === 400) {
      alert(result.message);
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to update user");
    }

    fetchUsers();
  } catch (error) {
    console.error("Error editing user:", error);
  }
}

fetchUsers();