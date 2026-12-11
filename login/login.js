const loginForm = document.querySelector('.login-form');
const emailInput = document.getElementById('email');
const successMessage = document.getElementById('sukses');

loginForm.addEventListener('submit', function() {
    successMessage.textContent = '';

    if (loginForm.dataset.valid !== 'true') {
        return;
    }

    const name = emailInput.value.trim().split('@')[0];
    successMessage.textContent = 'Mirë se erdhe, ' + name;
});
