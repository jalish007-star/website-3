const signinForm = document.getElementById('signinForm');
const password = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const message = document.getElementById('message');

// SHOW / HIDE PASSWORD

togglePassword.addEventListener('click', () => {

    if (password.type === 'password') {
        password.type = 'text';

        togglePassword.classList.remove('fa-eye');
        togglePassword.classList.add('fa-eye-slash');

    } else {
        password.type = 'password';

        togglePassword.classList.remove('fa-eye-slash');
        togglePassword.classList.add('fa-eye');
    }

});

// SIGN IN FORM

signinForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const userPassword = password.value;

    if (!email || !userPassword) {
        message.style.color = 'red';
        message.textContent = 'Please fill in all fields!';
        return;
    }

    message.style.color = 'green';
    message.textContent = 'Form validated successfully!';

    console.log('Email:', email);

});

// FORGOT PASSWORD

document.getElementById('forgotPassword').addEventListener('click', (e) => {

    e.preventDefault();

    const email = document.getElementById('email').value.trim();

    if (!email) {
        message.style.color = 'red';
        message.textContent = 'Please enter your email first!';
        return;
    }

    message.style.color = 'green';
    message.textContent = 'Password reset requires a connected backend.';

});
