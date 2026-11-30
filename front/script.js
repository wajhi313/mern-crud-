const API_URL = 'http://localhost:3000/api/users';

const userForm = document.getElementById('userForm');
const userIdInput = document.getElementById('userId');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const submitBtn = document.getElementById('submitBtn');
const userTableBody = document.getElementById('userTableBody');

// Page load hote hi saara data fetch karein (READ)
document.addEventListener('DOMContentLoaded', fetchUsers);

async function fetchUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();

  userTableBody.innerHTML = '';
  users.forEach(user => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>
        <button class="edit-btn" onclick="editUser('${user._id}', '${user.name}', '${user.email}')">Edit</button>
        <button class="delete-btn" onclick="deleteUser('${user._id}')">Delete</button>
      </td>
    `;
    userTableBody.appendChild(tr);
  });
}

// Form Submit (CREATE aur UPDATE dono handle karta hai)
userForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = userIdInput.value;
  const userData = {
    name: nameInput.value,
    email: emailInput.value
  };

  if (id) {
    // UPDATE
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    submitBtn.textContent = 'Add User';
    submitBtn.style.backgroundColor = '#28a745';
  } else {
    // CREATE
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
  }

  userForm.reset();
  userIdInput.value = '';
  fetchUsers();
});

// Edit button dabane par data form mein wapas laana
function editUser(id, name, email) {
  userIdInput.value = id;
  nameInput.value = name;
  emailInput.value = email;
  submitBtn.textContent = 'Update User';
  submitBtn.style.backgroundColor = '#007bff';
}

// DELETE
async function deleteUser(id) {
  if (confirm('Are you sure you want to delete this user?')) {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    fetchUsers();
  }
}