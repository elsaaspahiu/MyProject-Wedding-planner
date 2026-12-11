const passwordToggles = document.querySelectorAll('.password-toggle');

passwordToggles.forEach(function(button) {
    button.addEventListener('click', function() {
        const input = button.previousElementSibling;

        if (input.type === 'password') {
            input.type = 'text';
            button.textContent = 'Hide';
        } else {
            input.type = 'password';
            button.textContent = 'Show';
        }
    });
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getErrorElement(input) {
    return input ? document.getElementById(input.id + '-error') : null;
}

document.querySelectorAll('.login-form').forEach(function(form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        let isValid = true;

        const emailInput = form.querySelector('input[type="email"]');
        const passwordInput = form.querySelector('input[name="password"]');

        if (emailInput) {
            const emailError = getErrorElement(emailInput);
            if (emailError) {
                emailError.textContent = '';
            }

            if (!emailPattern.test(emailInput.value.trim())) {
                if (emailError) {
                    emailError.textContent = 'Please enter a valid email address';
                }
                isValid = false;
            }
        }

        if (passwordInput) {
            const passwordError = getErrorElement(passwordInput);
            if (passwordError) {
                passwordError.textContent = '';
            }

            if (passwordInput.value.length < 8) {
                if (passwordError) {
                    passwordError.textContent = 'Password must be at least 8 characters long';
                }
                isValid = false;
            }
        }

        form.dataset.valid = isValid ? 'true' : 'false';
    });
});
