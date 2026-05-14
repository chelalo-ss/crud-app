const API = "http://localhost:3000/users";

let editId = null;

// OBTENER USUARIOS

async function getUsers() {

  const res = await fetch(API);

  const users = await res.json();

  const list =
    document.getElementById("userList");

  list.innerHTML = "";

  users.forEach((user) => {

    list.innerHTML += `
    
      <li>

        <div class="user-info">

          <strong>${user.name}</strong>

          <span>${user.email}</span>

        </div>

        <div class="buttons">

          <button
            class="edit-btn"
            onclick="editUser(
              ${user.id},
              '${user.name}',
              '${user.email}'
            )">

            Editar

          </button>

          <button
            class="delete-btn"
            onclick="deleteUser(${user.id})">

            Eliminar

          </button>

        </div>

      </li>

    `;
  });
}

// AGREGAR O ACTUALIZAR

async function addUser() {

  const name =
    document.getElementById("name").value;

  const email =
    document.getElementById("email").value;

  if (name === "" || email === "") {

    alert("Completa todos los campos");

    return;
  }

  // UPDATE

  if (editId) {

    await fetch(`${API}/${editId}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
      }),

    });

    editId = null;

    document.getElementById("saveBtn").innerHTML =
      '<i class="fa-solid fa-floppy-disk"></i> Guardar Usuario';

  } else {

    // CREATE

    await fetch(API, {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
      }),

    });

  }

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";

  getUsers();
}

// EDITAR

function editUser(id, name, email) {

  document.getElementById("name").value =
    name;

  document.getElementById("email").value =
    email;

  editId = id;

  document.getElementById("saveBtn").innerHTML =
    '<i class="fa-solid fa-pen"></i> Actualizar Usuario';
}

// ELIMINAR

async function deleteUser(id) {

  const confirmDelete = confirm(
    "¿Deseas eliminar este usuario?"
  );

  if (!confirmDelete) return;

  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  getUsers();
}

// BUSCADOR

function searchUsers() {

  const input =
    document.getElementById("search")
    .value
    .toLowerCase();

  const users =
    document.querySelectorAll("#userList li");

  users.forEach((user) => {

    const text =
      user.innerText.toLowerCase();

    if (text.includes(input)) {

      user.style.display = "flex";

    } else {

      user.style.display = "none";

    }

  });
}

// DARK MODE

function toggleDarkMode() {

  document.documentElement.classList.toggle(
    "dark-mode"
  );
}

getUsers();