const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');

let login = localStorage.getItem('login') || '';

function toggleModalAuth() {
  modalAuth.classList.toggle('is-open');
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';

  if (modalAuth.classList.contains('is-open')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

function logIn(event) {
  event.preventDefault();
  login = loginInput.value.trim();
  const password = passwordInput.value.trim();

  if (!login || !password) {
    if (!login) {
      loginInput.style.borderColor = 'red';
    }
    if (!password) {
      passwordInput.style.borderColor = 'red';
    }
    alert('Заповніть логін та пароль!');
    return;
  }

  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
  localStorage.setItem('login', login);
  toggleModalAuth();
  buttonAuth.removeEventListener('click', toggleModalAuth);
  closeAuth.removeEventListener('click', toggleModalAuth);
  logInForm.removeEventListener('submit', logIn);
  logInForm.reset();
  checkAuth();
}

function logOut() {
  login = '';
  localStorage.removeItem('login');
  buttonAuth.style.display = '';
  buttonOut.style.display = '';
  userName.style.display = '';
  userName.textContent = '';
  buttonOut.removeEventListener('click', logOut);
  checkAuth();
}

function authorized() {
  userName.textContent = login;
  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'flex';
  userName.style.display = 'inline';
  buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

modalAuth.addEventListener('click', function (event) {
  if (event.target === modalAuth) {
    toggleModalAuth();
  }
});

loginInput.addEventListener('input', function () {
  if (loginInput.value.trim()) {
    loginInput.style.borderColor = '';
  }
});

passwordInput.addEventListener('input', function () {
  if (passwordInput.value.trim()) {
    passwordInput.style.borderColor = '';
  }
});

checkAuth();