const API_URL = "https://69abec0c9ca639a5217dbc45.mockapi.io/Contacts";
const contactList = document.getElementById("contactList");
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
let editId = null;
async function fetchContacts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  renderContacts(data);
}
function renderContacts(contacts) {
  contactList.innerHTML = "";
  contacts.forEach((contact) => {
    const li = document.createElement("li");
    li.classList.add("contact-item");
    const span = document.createElement("span");
    span.textContent = `${contact.name} - ${contact.phone}`;
    const btnDiv = document.createElement("div");
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit-btn");
    editBtn.addEventListener("click", () => {
      nameInput.value = contact.name;
      phoneInput.value = contact.phone;
      editId = contact.id;
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", async () => {
      await fetch(`${API_URL}/${contact.id}`, { method: "DELETE" });
      fetchContacts();
    });
    btnDiv.appendChild(editBtn);
    btnDiv.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(btnDiv);
    contactList.appendChild(li);
  });
}
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  if (!name || !phone) return;
  if (editId) {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });
    editId = null;
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });
  }
  nameInput.value = "";
  phoneInput.value = "";
  fetchContacts();
});
fetchContacts();
