// Function to toggle between Sign In and Sign Up forms
function toggleForms(formId) {
    const signInForm = document.getElementById('signin');
    const signUpForm = document.getElementById('signup');

    if (formId === 'signin') {
        signInForm.style.display = 'block';
        signUpForm.style.display = 'none';
    } else if (formId === 'signup') {
        signInForm.style.display = 'none';
        signUpForm.style.display = 'block';
    }
}

// Add event listeners to the links in the forms
document.addEventListener('DOMContentLoaded', function () {
    const signInLink = document.querySelector('#signup a[href="#signin"]');
    const signUpLink = document.querySelector('#signin a[href="#signup"]');

    if (signInLink) {
        signInLink.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link behavior
            toggleForms('signin');
        });
    }

    if (signUpLink) {
        signUpLink.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link behavior
            toggleForms('signup');
        });
    }
});

