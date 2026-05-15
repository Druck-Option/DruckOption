/**
 * FORMPEAK — Auth Module
 */
const Auth = (() => {
  const sb = window.SupabaseClient;

  let currentUser = null;

  // ---- Helpers ----
  function showToast(msg, type = 'info') {
    if (window.UI) window.UI.toast(msg, type);
    else console.log(`[Toast:${type}]`, msg);
  }

  function setLoading(btnEl, loading) {
    if (!btnEl) return;
    if (loading) {
      btnEl.dataset.origText = btnEl.innerHTML;
      btnEl.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
      btnEl.disabled = true;
    } else {
      btnEl.innerHTML = btnEl.dataset.origText || 'Submit';
      btnEl.disabled = false;
    }
  }

  // ---- Session ----
  async function loadUser() {
    const stored = localStorage.getItem('fp_user');
    if (stored) {
      try { currentUser = JSON.parse(stored); } catch {}
    }
    const { data } = await sb.auth.getUser();
    if (data?.user) {
      currentUser = data.user;
      localStorage.setItem('fp_user', JSON.stringify(data.user));
    }
    updateNavUI();
    return currentUser;
  }

  function getUser() { return currentUser; }
  function isLoggedIn() { return !!currentUser; }

  // ---- Nav UI ----
  function updateNavUI() {
    const loginLink = document.getElementById('nav-login-link');
    const accountLink = document.getElementById('nav-account-link');
    const userBtn = document.getElementById('nav-user-btn');

    if (isLoggedIn()) {
      if (loginLink) loginLink.style.display = 'none';
      if (accountLink) accountLink.style.display = 'flex';
      if (userBtn) {
        userBtn.title = currentUser.email;
        userBtn.innerHTML = `<i class="fa-solid fa-user-check"></i>`;
        userBtn.style.borderColor = 'var(--accent)';
        userBtn.style.color = 'var(--accent)';
      }
    } else {
      if (loginLink) loginLink.style.display = '';
      if (accountLink) accountLink.style.display = 'none';
    }
  }

  // ---- Register ----
  async function register(email, password, fullName, company) {
    if (!email || !password) return { error: 'Bitte alle Felder ausfüllen.' };
    if (password.length < 8) return { error: 'Passwort muss mindestens 8 Zeichen haben.' };

    const { data, error } = await sb.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, company } }
    });

    if (error) return { error: error.message };

    // Create profile
    if (data?.user) {
      await sb.from('profiles').insert([{
        id: data.user.id,
        full_name: fullName,
        company: company || null
      }]);

      currentUser = data.user;
      localStorage.setItem('fp_user', JSON.stringify(currentUser));
      updateNavUI();
    }

    return { data };
  }

  // ---- Login ----
  async function login(email, password) {
    if (!email || !password) return { error: 'Bitte E-Mail und Passwort eingeben.' };

    const { data, error } = await sb.auth.signInWithPassword({ email, password });

    if (error) return { error: 'E-Mail oder Passwort falsch.' };

    currentUser = data.user;
    localStorage.setItem('fp_user', JSON.stringify(currentUser));
    updateNavUI();

    return { data };
  }

  // ---- Logout ----
  async function logout() {
    await sb.auth.signOut();
    currentUser = null;
    localStorage.removeItem('fp_user');
    updateNavUI();
    showToast('Erfolgreich abgemeldet.', 'info');
    if (window.location.pathname !== '/') {
      window.location.href = 'index.html';
    }
  }

  // ---- Reset Password ----
  async function resetPassword(email) {
    const { error } = await sb.auth.resetPasswordForEmail(email);
    if (error) return { error: error.message };
    return { data: true };
  }

  // ---- Auth Form Handlers ----
  function initLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const email = form.querySelector('#login-email')?.value?.trim();
      const password = form.querySelector('#login-password')?.value;

      setLoading(btn, true);
      const { data, error } = await login(email, password);
      setLoading(btn, false);

      if (error) {
        showFormError(form, error);
      } else {
        showToast('Willkommen zurück! 👋', 'success');
        const redirect = new URLSearchParams(window.location.search).get('redirect') || 'index.html';
        setTimeout(() => window.location.href = redirect, 800);
      }
    });
  }

  function initRegisterForm() {
    const form = document.getElementById('register-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const email = form.querySelector('#reg-email')?.value?.trim();
      const password = form.querySelector('#reg-password')?.value;
      const fullName = form.querySelector('#reg-name')?.value?.trim();
      const company = form.querySelector('#reg-company')?.value?.trim();

      setLoading(btn, true);
      const { data, error } = await register(email, password, fullName, company);
      setLoading(btn, false);

      if (error) {
        showFormError(form, error);
      } else {
        showToast('Konto erstellt! Willkommen bei FORMPEAK.', 'success');
        setTimeout(() => window.location.href = 'index.html', 1200);
      }
    });
  }

  function initResetForm() {
    const form = document.getElementById('reset-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const email = form.querySelector('#reset-email')?.value?.trim();

      setLoading(btn, true);
      const { error } = await resetPassword(email);
      setLoading(btn, false);

      if (error) {
        showFormError(form, error);
      } else {
        showToast('Passwort-Reset-Link gesendet!', 'success');
        form.closest('.auth-card').querySelector('.reset-success')?.classList.remove('hidden');
      }
    });
  }

  function showFormError(form, msg) {
    let errEl = form.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.className = 'form-error';
      form.prepend(errEl);
    }
    errEl.textContent = msg;
    errEl.style.display = 'block';
    setTimeout(() => errEl.style.display = 'none', 4000);
  }

  // ---- Auth Tabs (Login/Register toggle) ----
  function initAuthTabs() {
    const tabs = document.querySelectorAll('.auth-tab');
    const panels = document.querySelectorAll('.auth-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${target}`)?.classList.add('active');
      });
    });
  }

  // ---- Init ----
  async function init() {
    await loadUser();
    initLoginForm();
    initRegisterForm();
    initResetForm();
    initAuthTabs();

    // Logout button
    document.querySelectorAll('[data-action=logout]').forEach(btn => {
      btn.addEventListener('click', logout);
    });

    // Protect configurator page
    const isConfigPage = document.body.dataset.page === 'configurator';
    // Removed login requirement — allow guests to configure, require login only at checkout
  }

  return { init, login, logout, register, resetPassword, getUser, isLoggedIn, updateNavUI };
})();

document.addEventListener('DOMContentLoaded', () => Auth.init());
