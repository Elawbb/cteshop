// Theme Toggle
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
          body.setAttribute('data-theme', 'dark');
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
}

themeIcon.addEventListener('click', () => {
          if (body.hasAttribute('data-theme')) {
                    body.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
          } else {
                    body.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
          }
});

// Account data
let accountData = JSON.parse(localStorage.getItem('accountData')) || {
          name: 'አበበ ከበደ',
          email: 'abebe@gebeya.et',
          phone: '+251 912 345678',
          city: 'አዲስ አበባ',
          language: 'am',
          currency: 'ETB',
          emailNotif: true,
          smsNotif: false
};

let addresses = JSON.parse(localStorage.getItem('addresses')) || [
          { id: 1, type: 'ቤት', city: 'አዲስ አበባ', detail: 'ቦሌ መንገድ', phone: '+251 912 345678' },
          { id: 2, type: 'ሥራ', city: 'አዲስ አበባ', detail: 'ሜክሲኮ አደባባይ', phone: '+251 911 234567' }
];

let editingField = null;

// DOM elements
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const city = document.getElementById('city');
const language = document.getElementById('language');
const currency = document.getElementById('currency');
const emailNotif = document.getElementById('emailNotif');
const smsNotif = document.getElementById('smsNotif');
const saveProfileBtn = document.getElementById('saveProfile');
const cancelEditBtn = document.getElementById('cancelEdit');
const editFields = document.querySelectorAll('.edit-field');
const addressList = document.getElementById('addressList');
const addAddressBtn = document.getElementById('addAddress');
const addressModal = document.getElementById('addressModal');
const closeModal = document.getElementById('closeModal');
const saveAddress = document.getElementById('saveAddress');
const passwordModal = document.getElementById('passwordModal');
const changePassword = document.getElementById('changePassword');
const closePasswordModal = document.getElementById('closePasswordModal');
const savePassword = document.getElementById('savePassword');
const logoutBtn = document.getElementById('logoutBtn');
const cartBadge = document.getElementById('cartBadge');

// Load account data
function loadAccountData() {
          fullName.value = accountData.name;
          email.value = accountData.email;
          phone.value = accountData.phone;
          city.value = accountData.city;
          language.value = accountData.language;
          currency.value = accountData.currency;
          emailNotif.checked = accountData.emailNotif;
          smsNotif.checked = accountData.smsNotif;
}

// Save account data
function saveAccountData() {
          localStorage.setItem('accountData', JSON.stringify(accountData));
}

// Edit field
editFields.forEach(btn => {
          btn.addEventListener('click', (e) => {
                    const field = e.currentTarget.dataset.field;
                    const input = e.currentTarget.closest('.form-group').querySelector('input');

                    if (editingField === field) {
                              // Cancel edit
                              input.disabled = true;
                              editingField = null;
                              saveProfileBtn.style.display = 'none';
                              cancelEditBtn.style.display = 'none';
                              btn.innerHTML = '<i class="fas fa-pen"></i>';
                    } else {
                              // Start edit
                              if (editingField) {
                                        // Reset previous edit
                                        document.querySelectorAll('.form-group input').forEach(i => i.disabled = true);
                                        document.querySelectorAll('.edit-field').forEach(b => b.innerHTML = '<i class="fas fa-pen"></i>');
                              }

                              input.disabled = false;
                              input.focus();
                              editingField = field;
                              saveProfileBtn.style.display = 'block';
                              cancelEditBtn.style.display = 'block';
                              btn.innerHTML = '<i class="fas fa-times"></i>';
                    }
          });
});

// Save profile changes
saveProfileBtn.addEventListener('click', () => {
          accountData.name = fullName.value;
          accountData.email = email.value;
          accountData.phone = phone.value;
          accountData.city = city.value;

          document.querySelectorAll('.form-group input').forEach(i => i.disabled = true);
          document.querySelectorAll('.edit-field').forEach(b => b.innerHTML = '<i class="fas fa-pen"></i>');

          editingField = null;
          saveProfileBtn.style.display = 'none';
          cancelEditBtn.style.display = 'none';

          saveAccountData();
          alert('መረጃዎ ተቀምጧል!');
});

// Cancel edit
cancelEditBtn.addEventListener('click', () => {
          loadAccountData();
          document.querySelectorAll('.form-group input').forEach(i => i.disabled = true);
          document.querySelectorAll('.edit-field').forEach(b => b.innerHTML = '<i class="fas fa-pen"></i>');

          editingField = null;
          saveProfileBtn.style.display = 'none';
          cancelEditBtn.style.display = 'none';
});

// Preferences changes
language.addEventListener('change', () => {
          accountData.language = language.value;
          saveAccountData();
});

currency.addEventListener('change', () => {
          accountData.currency = currency.value;
          saveAccountData();
});

emailNotif.addEventListener('change', () => {
          accountData.emailNotif = emailNotif.checked;
          saveAccountData();
});

smsNotif.addEventListener('change', () => {
          accountData.smsNotif = smsNotif.checked;
          saveAccountData();
});

// Render addresses
function renderAddresses() {
          addressList.innerHTML = addresses.map(addr => `
        <div class="address-item" data-id="${addr.id}">
            <div class="address-details">
                <p class="address-type">${addr.type}</p>
                <p>${addr.detail}, ${addr.city}</p>
                <p>ኢትዮጵያ</p>
                <p class="address-phone">${addr.phone}</p>
            </div>
            <div class="address-actions">
                <button class="address-edit" onclick="editAddress(${addr.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="address-delete" onclick="deleteAddress(${addr.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Add address
addAddressBtn.addEventListener('click', () => {
          document.getElementById('addressType').value = '';
          document.getElementById('addressCity').value = '';
          document.getElementById('addressDetail').value = '';
          document.getElementById('addressPhone').value = '';
          addressModal.style.display = 'flex';
});

// Save address
saveAddress.addEventListener('click', () => {
          const type = document.getElementById('addressType').value;
          const city = document.getElementById('addressCity').value;
          const detail = document.getElementById('addressDetail').value;
          const phone = document.getElementById('addressPhone').value;

          if (type && city && detail) {
                    const newAddress = {
                              id: Date.now(),
                              type,
                              city,
                              detail,
                              phone
                    };

                    addresses.push(newAddress);
                    localStorage.setItem('addresses', JSON.stringify(addresses));
                    renderAddresses();
                    addressModal.style.display = 'none';
          } else {
                    alert('እባክዎ ሁሉንም መረጃዎች ይሙሉ');
          }
});

// Edit address
window.editAddress = function (id) {
          const address = addresses.find(a => a.id === id);
          if (address) {
                    document.getElementById('addressType').value = address.type;
                    document.getElementById('addressCity').value = address.city;
                    document.getElementById('addressDetail').value = address.detail;
                    document.getElementById('addressPhone').value = address.phone;

                    // Remove old and add new on save
                    const oldSave = saveAddress.onclick;
                    saveAddress.onclick = () => {
                              addresses = addresses.filter(a => a.id !== id);
                              saveAddress.onclick = oldSave;
                              saveAddress.click();
                    };

                    addressModal.style.display = 'flex';
          }
}

// Delete address
window.deleteAddress = function (id) {
          if (confirm('እርግጠኛ ነዎት?')) {
                    addresses = addresses.filter(a => a.id !== id);
                    localStorage.setItem('addresses', JSON.stringify(addresses));
                    renderAddresses();
          }
}

// Close modal
closeModal.addEventListener('click', () => {
          addressModal.style.display = 'none';
});

// Change password
changePassword.addEventListener('click', () => {
          passwordModal.style.display = 'flex';
});

closePasswordModal.addEventListener('click', () => {
          passwordModal.style.display = 'none';
});

savePassword.addEventListener('click', () => {
          const current = document.getElementById('currentPass').value;
          const newPass = document.getElementById('newPass').value;
          const confirm = document.getElementById('confirmPass').value;

          if (!current || !newPass || !confirm) {
                    alert('እባክዎ ሁሉንም መረጃዎች ይሙሉ');
                    return;
          }

          if (newPass !== confirm) {
                    alert('አዲሱ የይለፍ ቃል አይዛመድም');
                    return;
          }

          alert('የይለፍ ቃልዎ ተቀይሯል!');
          passwordModal.style.display = 'none';
          document.getElementById('currentPass').value = '';
          document.getElementById('newPass').value = '';
          document.getElementById('confirmPass').value = '';
});

// Logout
logoutBtn.addEventListener('click', () => {
          localStorage.removeItem('isLoggedIn');
          window.location.href = 'index.html';
});

// Update cart badge
function updateCartBadge() {
          const cart = JSON.parse(localStorage.getItem('cart')) || [];
          const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
          if (cartBadge) {
                    cartBadge.textContent = totalItems;
                    cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
          }
}

// Initial load
loadAccountData();
renderAddresses();
updateCartBadge();

// Close modals when clicking outside
window.addEventListener('click', (e) => {
          if (e.target === addressModal) {
                    addressModal.style.display = 'none';
          }
          if (e.target === passwordModal) {
                    passwordModal.style.display = 'none';
          }
});