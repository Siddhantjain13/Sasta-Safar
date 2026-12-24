/**
 * ==========================================================================
 * ScholarSathi - Authentication Controller (Login & Registration)
 * Handles Client-side Validation, Mock Sessions, & Node.js API Compatibility
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initRegisterForm();
  initPasswordToggles();
});

/**
 * Initializes Student Login Form
 */
function initLoginForm() {
  const form = document.getElementById('studentLoginForm');
  const demoBtn = document.getElementById('demoFillLoginBtn');

  const adminDemoBtn = document.getElementById('demoFillAdminBtn');

  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      const emailField = document.getElementById('loginIdentifier');
      const passField = document.getElementById('loginPassword');
      if (emailField) emailField.value = "aman.verma@example.in";
      if (passField) passField.value = "Scholar@2026";
      showToast("Student Demo Filled", "Click 'Sign In' to enter student dashboard.", "info");
    });
  }

  if (adminDemoBtn) {
    adminDemoBtn.addEventListener('click', () => {
      const emailField = document.getElementById('loginIdentifier');
      const passField = document.getElementById('loginPassword');
      if (emailField) emailField.value = "admin@scholarsathi.in";
      if (passField) passField.value = "Admin@2026";
      showToast("Admin Demo Filled", "Click 'Sign In' to enter administrative control panel.", "info");
    });
  }

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const identifier = document.getElementById('loginIdentifier')?.value.trim();
    const password = document.getElementById('loginPassword')?.value;
    const submitBtn = form.querySelector('button[type="submit"]');

    // Validation
    if (!identifier) {
      showToast("Input Required", "Please enter your Registered Email or Mobile Number.", "warning");
      return;
    }
    if (!password || password.length < 6) {
      showToast("Invalid Password", "Password must be at least 6 characters long.", "warning");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Signing in... <span class="animate-spin" style="display:inline-block;">⟳</span>`;
    }

    try {
      const response = await apiClient.login(identifier, password);
      if (response.success) {
        showToast("Welcome Back!", `Signed in successfully as ${response.user.name}.`, "success");
        setTimeout(() => {
          if (response.user && response.user.role === 'admin') {
            window.location.href = 'admin.html';
          } else {
            window.location.href = 'dashboard.html';
          }
        }, 600);
      } else {
        showToast("Sign In Failed", response.message || "Invalid credentials.", "error");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `Sign In to Dashboard`;
        }
      }
    } catch (err) {
      showToast("Connection Error", "Could not reach authentication service.", "error");
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Sign In to Dashboard`;
      }
    }
  });
}

/**
 * Initializes Student Registration Form
 */
function initRegisterForm() {
  const form = document.getElementById('studentRegisterForm');
  const demoRegBtn = document.getElementById('demoFillRegisterBtn');
  const passInput = document.getElementById('regPassword');

  if (passInput) {
    passInput.addEventListener('input', () => {
      updatePasswordStrength(passInput.value);
    });
  }

  if (demoRegBtn) {
    demoRegBtn.addEventListener('click', () => {
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      };
      setVal('regName', 'Sneha Kumari');
      setVal('regEmail', 'sneha.kumari@example.in');
      setVal('regPhone', '9876543210');
      setVal('regState', 'Maharashtra');
      setVal('regCourse', 'Undergraduate (Professional - B.Tech/MBBS/BBA/Law)');
      setVal('regPassword', 'Scholar@2026');
      setVal('regConfirmPassword', 'Scholar@2026');
      const terms = document.getElementById('regTerms');
      if (terms) terms.checked = true;

      updatePasswordStrength('Scholar@2026');
      showToast("Demo Profile Filled", "Click 'Create Student Account' to complete demo registration.", "info");
    });
  }

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('regName')?.value.trim();
    const email = document.getElementById('regEmail')?.value.trim();
    const phone = document.getElementById('regPhone')?.value.trim();
    const state = document.getElementById('regState')?.value;
    const course = document.getElementById('regCourse')?.value;
    const password = document.getElementById('regPassword')?.value;
    const confirmPassword = document.getElementById('regConfirmPassword')?.value;
    const terms = document.getElementById('regTerms')?.checked;
    const submitBtn = form.querySelector('button[type="submit"]');

    // Validation
    if (!name || !email || !phone || !state || !course || !password) {
      showToast("Missing Information", "Please fill in all mandatory fields.", "warning");
      return;
    }

    if (!terms) {
      showToast("Terms Required", "Please accept the Terms of Service & Privacy Policy.", "warning");
      return;
    }

    if (password !== confirmPassword) {
      showToast("Password Mismatch", "Passwords do not match. Please re-enter.", "error");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Creating Account... <span class="animate-spin" style="display:inline-block;">⟳</span>`;
    }

    try {
      const regData = { name, email, phone, state, course, password };
      const response = await apiClient.register(regData);

      if (response.success) {
        showToast("Account Created!", "Registration successful. Taking you to your dashboard...", "success");
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 700);
      } else {
        showToast("Registration Failed", response.message || "Could not register.", "error");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `Create Free Student Account`;
        }
      }
    } catch (err) {
      showToast("Error", "Could not complete registration.", "error");
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Create Free Student Account`;
      }
    }
  });
}

/**
 * Visual Password Strength Meter
 */
function updatePasswordStrength(val) {
  const meter = document.getElementById('passwordStrengthBar');
  const label = document.getElementById('passwordStrengthLabel');
  if (!meter || !label) return;

  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  if (val.length === 0) {
    meter.style.width = '0%';
    label.textContent = '';
  } else if (score <= 2) {
    meter.style.width = '33%';
    meter.style.backgroundColor = 'var(--color-accent-red)';
    label.textContent = 'Weak Password';
    label.style.color = 'var(--color-accent-red)';
  } else if (score <= 4) {
    meter.style.width = '66%';
    meter.style.backgroundColor = 'var(--color-accent-amber)';
    label.textContent = 'Medium Strength';
    label.style.color = 'var(--color-accent-amber)';
  } else {
    meter.style.width = '100%';
    meter.style.backgroundColor = 'var(--color-accent-green)';
    label.textContent = 'Strong Password';
    label.style.color = 'var(--color-accent-green)';
  }
}

/**
 * Password Visibility Toggle
 */
function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll('.password-toggle-btn');
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      if (!input) return;

      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
      } else {
        input.type = 'password';
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
      }
    });
  });
}
