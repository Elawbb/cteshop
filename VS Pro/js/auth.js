// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
          body.setAttribute('data-theme', 'dark');
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
          if (body.hasAttribute('data-theme')) {
                    body.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                    showToast('Light mode activated', 'info');
          } else {
                    body.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                    showToast('Dark mode activated', 'info');
          }
});

// Language Toggle
const languageToggle = document.getElementById('languageToggle');
if (languageToggle) {
          const amharicSpan = languageToggle.querySelector('.amharic');
          const englishSpan = languageToggle.querySelector('.english');
          const amharicElements = document.querySelectorAll('.amharic');
          const englishElements = document.querySelectorAll('.english');

          // Check for saved language
          const savedLanguage = localStorage.getItem('language') || 'am';
          if (savedLanguage === 'en') {
                    amharicElements.forEach(el => el.style.display = 'none');
                    englishElements.forEach(el => el.style.display = '');
                    amharicSpan?.classList.remove('active');
                    englishSpan?.classList.add('active');
          } else {
                    amharicElements.forEach(el => el.style.display = '');
                    englishElements.forEach(el => el.style.display = 'none');
                    amharicSpan?.classList.add('active');
                    englishSpan?.classList.remove('active');
          }

          languageToggle.addEventListener('click', () => {
                    const currentLang = localStorage.getItem('language') || 'am';
                    const newLang = currentLang === 'am' ? 'en' : 'am';

                    if (newLang === 'en') {
                              amharicElements.forEach(el => el.style.display = 'none');
                              englishElements.forEach(el => el.style.display = '');
                              amharicSpan?.classList.remove('active');
                              englishSpan?.classList.add('active');
                              showToast('Language switched to English', 'info');
                    } else {
                              amharicElements.forEach(el => el.style.display = '');
                              englishElements.forEach(el => el.style.display = 'none');
                              amharicSpan?.classList.add('active');
                              englishSpan?.classList.remove('active');
                              showToast('ቋንቋ ወደ አማርኛ ተቀይሯል', 'info');
                    }

                    localStorage.setItem('language', newLang);
          });
}

// Tab switching
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

if (loginTab && registerTab) {
          loginTab.addEventListener('click', () => {
                    loginTab.classList.add('active');
                    registerTab.classList.remove('active');
                    loginForm.classList.add('active');
                    registerForm.classList.remove('active');
          });

          registerTab.addEventListener('click', () => {
                    registerTab.classList.add('active');
                    loginTab.classList.remove('active');
                    registerForm.classList.add('active');
                    loginForm.classList.remove('active');
          });
}

// Login Form
const loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
          loginBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const email = document.getElementById('loginEmail')?.value;
                    const password = document.getElementById('loginPassword')?.value;
                    const remember = document.getElementById('rememberMe')?.checked;

                    if (!email || !password) {
                              showToast('Please enter email and password', 'error');
                              return;
                    }

                    // Simulate login
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    if (remember) {
                              localStorage.setItem('rememberUser', 'true');
                    }

                    showToast('Login successful! Redirecting...', 'success');
                    setTimeout(() => {
                              window.location.href = 'shop.html';
                    }, 1500);
          });
}

// Register Form
const registerBtn = document.getElementById('registerBtn');
if (registerBtn) {
          registerBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const name = document.getElementById('regName')?.value;
                    const email = document.getElementById('regEmail')?.value;
                    const phone = document.getElementById('regPhone')?.value;
                    const password = document.getElementById('regPassword')?.value;
                    const confirm = document.getElementById('regConfirmPass')?.value;

                    if (!name || !email || !password || !confirm) {
                              showToast('Please fill all required fields', 'error');
                              return;
                    }

                    if (password !== confirm) {
                              showToast('Passwords do not match', 'error');
                              return;
                    }

                    // Save user data
                    const userData = { name, email, phone };
                    localStorage.setItem('userData', JSON.stringify(userData));
                    localStorage.setItem('isLoggedIn', 'true');

                    showToast('Registration successful! Redirecting...', 'success');
                    setTimeout(() => {
                              window.location.href = 'shop.html';
                    }, 1500);
          });
}

// Forgot Password
const forgotPassword = document.getElementById('forgotPassword');
if (forgotPassword) {
          forgotPassword.addEventListener('click', (e) => {
                    e.preventDefault();
                    showToast('Password reset link sent to your email', 'info');
          });
}

// Toast Notification System
function showToast(message, type = 'info') {
          const container = document.getElementById('toastContainer');
          if (!container) return;

          const toast = document.createElement('div');
          toast.className = `toast ${type}`;

          let icon = 'fa-info-circle';
          if (type === 'success') icon = 'fa-check-circle';
          if (type === 'error') icon = 'fa-exclamation-circle';

          toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

          container.appendChild(toast);

          setTimeout(() => {
                    toast.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => {
                              toast.remove();
                    }, 300);
          }, 3000);
}

// Check if user is logged in
if (!localStorage.getItem('isLoggedIn') && window.location.pathname.includes('shop.html')) {
          window.location.href = 'index.html';
}