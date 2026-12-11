const registerForm = document.querySelector('.login-form');
const registerPassword = document.getElementById('register-password');
const confirmPassword = document.getElementById('confirm-password');
const confirmPasswordError = document.getElementById('confirm-password-error');

registerForm.addEventListener('submit', function() {
    confirmPasswordError.textContent = '';

    if (confirmPassword.value !== registerPassword.value) {
        confirmPasswordError.textContent = 'Passwords do not match';
    }
});
