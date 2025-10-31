const API_URL = 'http://localhost:5000/api/contacts';

// Add Contact
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, email })
  });

  document.getElementById('contactForm').reset();
  loadContacts();
});

// Load All Contacts
async function loadContacts() {
  const res = await fetch(API_URL);
  const contacts = await res.json();
  const list = document.getElementById('contactList');
  list.innerHTML = '';

  contacts.forEach(contact => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${contact.name} - ${contact.phone} - ${contact.email}
      <button onclick="deleteContact('${contact._id}')">❌</button>
    `;
    list.appendChild(li);
  });
}

// Delete Contact
async function deleteContact(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadContacts();
}

// Initial Load
loadContacts();
