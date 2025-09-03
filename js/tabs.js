// document.addEventListener("DOMContentLoaded", function () {
//     const loginTab = document.querySelector('.login-tab');
//     const registerTab = document.querySelector('.register-tab');
//     document.getElementById('toRegister').addEventListener('click', function (e) {
//         e.preventDefault();
//         loginTab.classList.remove('active')
//         registerTab.classList.add('active')
//     });
//     document.getElementById('toLogin').addEventListener('click', function (e) {
//         e.preventDefault();
//         loginTab.classList.add('active')
//         registerTab.classList.remove('active')
//     });
// });
// const form = document.getElementById('authForm');
// const toggleBtn = document.getElementById('toggleBtn');
// const formTitle = document.getElementById('formTitle');
// const submitBtn = document.getElementById('submitBtn');
// const signupFields = document.querySelector('.signup-fields');
// const confirmPasswordField = form.querySelector('input[name="confirmPassword"]');
// let isLogin = true;

// toggleBtn.addEventListener('click', () => {
//     isLogin = !isLogin;
//     formTitle.textContent = isLogin ? 'Welcome back' : 'Create account';
//     submitBtn.textContent = isLogin ? 'Sign in' : 'Create account';
//     toggleBtn.textContent = isLogin ? 'Sign up' : 'Log in';
//     document.querySelector('.toggle-text').firstChild.textContent = 
//         isLogin ? "Don't have an account? " : "Already have an account? ";
    
//     // Toggle signup fields visibility
//     signupFields.classList.toggle('hidden');
//     confirmPasswordField.classList.toggle('hidden');

//     // Reset form
//     form.reset();
// });

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const formData = new FormData(form);
//     const data = Object.fromEntries(formData);

//     if (!data.email || !data.password) {
//         alert('Please fill in all required fields');
//         return;
//     }

//     if (!isLogin) {
//         // Validate signup fields
//         if (!data.name || !data.age || !data.country) {
//             alert('Please fill in all required fields');
//             return;
//         }

//         if (data.password !== data.confirmPassword) {
//             alert('Passwords do not match');
//             return;
//         }

//         if (data.age < 13) {
//             alert('You must be at least 13 years old to create an account');
//             return;
//         }

//         console.log('Creating account with:', {
//             email: data.email,
//             name: data.name,
//             age: data.age,
//             country: data.country,
//             password: '********'
//         });
//     } else {
//         console.log('Logging in with:', {
//             email: data.email,
//             password: '********'
//         });
//     }

//     alert(isLogin ? 'Logging in...' : 'Creating account...');
// });


// New
// const form = document.getElementById('authForm');
// const toggleBtn = document.getElementById('toggleBtn');
// const formTitle = document.getElementById('formTitle');
// const submitBtn = document.getElementById('submitBtn');
// const signupFields = document.querySelector('.signup-fields');
// const confirmPasswordField = form.querySelector('input[name="confirmPassword"]');
// let isLogin = true;
// toggleBtn.addEventListener('click', () => {
//     isLogin = !isLogin;
//     formTitle.textContent = isLogin ? 'Welcome back' : 'Create account';
//     submitBtn.textContent = isLogin ? 'Sign in' : 'Create account';
//     toggleBtn.textContent = isLogin ? 'Sign up' : 'Log in';
//     document.querySelector('.toggle-text').firstChild.textContent = 
//         isLogin ? "Don't have an account? " : "Already have an account? ";

//     signupFields.classList.toggle('hidden');
//     confirmPasswordField.classList.toggle('hidden');
//     form.reset();
// });

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     const formData = new FormData(form);
//     const data = Object.fromEntries(formData);

//     if (!data.email || !data.password) {
//         alert('Please fill in all required fields');
//         return;
//     }

//     if (!isLogin) {
//         if (!data.name || !data.age || !data.country) {
//             alert('Please fill in all required fields');
//             return;
//         }

//         if (data.password !== data.confirmPassword) {
//             alert('Passwords do not match');
//             return;
//         }

//         if (parseInt(data.age) < 13) {
//             alert('You must be at least 13 years old to create an account');
//             return;
//         }

//         // Save user data in localStorage
//         const userData = {
//             email: data.email,
//             password: data.password,
//             name: data.name,
//             age: data.age,
//             country: data.country
//         };
//         localStorage.setItem('user', JSON.stringify(userData));
//         alert('Account created successfully! Please sign in.');
//         toggleBtn.click(); // Switch to login form
//     } else {
//         const savedUser = JSON.parse(localStorage.getItem('user'));
//         if (!savedUser || data.email !== savedUser.email || data.password !== savedUser.password) {
//             alert('Invalid email or password');
//             return;
//         }

//         alert('Login successful!');
//         window.location.href = 'profile.html'; // Navigate to home page
//     }
// });


// form.addEventListener('submit', (e) => {
//     // Remove required from hidden inputs BEFORE preventing default behavior
//     const allInputs = form.querySelectorAll('input, select');
//     allInputs.forEach(input => {
//         if (input.closest('.hidden') || input.classList.contains('hidden')) {
//             input.removeAttribute('required');
//         } else {
//             input.setAttribute('required', '');
//         }
//     });

//     e.preventDefault(); // بعد التحقق من الحقول

//     const formData = new FormData(form);
//     const data = Object.fromEntries(formData);

//     if (!data.email || !data.password) {
//         alert('Please fill in all required fields');
//         return;
//     }

//     if (!isLogin) {
//         if (!data.name || !data.age || !data.country || !data.confirmPassword) {
//             alert('Please fill in all required fields');
//             return;
//         }
//         if (data.password !== data.confirmPassword) {
//             alert('Passwords do not match');
//             return;
//         }
//         if (parseInt(data.age) < 5) {
//             alert('You must be at least 13 years old to create an account');
//             return;
//         }

//         const userData = {
//             email: data.email,
//             password: data.password,
//             name: data.name,
//             age: data.age,
//             country: data.country
//         };
//         localStorage.setItem('user', JSON.stringify(userData));
//         alert('Account created successfully! Please sign in.');
//         toggleBtn.click(); // Switch to login form
//     } else {
//         const savedUser = JSON.parse(localStorage.getItem('user'));
//         if (!savedUser || data.email !== savedUser.email || data.password !== savedUser.password) {
//             alert('Invalid email or password');
//             return;
//         }

//         alert('Login successful!');
//         window.location.href = 'profile.html';
//     }
// });


// final code login


const form = document.getElementById('authForm');
const toggleBtn = document.getElementById('toggleBtn');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const signupFields = document.querySelector('.signup-fields');
const confirmPasswordField = form.querySelector('input[name="confirmPassword"]');
let isLogin = true;
toggleBtn.addEventListener('click', () => {
    isLogin = !isLogin;
    formTitle.textContent = isLogin ? 'Welcome back' : 'Create account';
    submitBtn.textContent = isLogin ? 'Sign in' : 'Create account';
    toggleBtn.textContent = isLogin ? 'Sign up' : 'Log in';
    document.querySelector('.toggle-text').firstChild.textContent =
        isLogin ? "Don't have an account? " : "Already have an account? ";
    signupFields.classList.toggle('hidden');
    confirmPasswordField.classList.toggle('hidden');
    form.reset();
});
form.addEventListener('submit', (e) => {
    e.preventDefault();
    // تعطيل التحقق من الحقول المخفية
    const allInputs = form.querySelectorAll('input, select');
    allInputs.forEach(input => {
        if (input.closest('.hidden') || input.classList.contains('hidden')) {
            input.removeAttribute('required');
        } else {
            input.setAttribute('required', '');
        }
    });
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    if (!data.email || !data.password) {
        alert('Please fill in all required fields');
        return;
    }
    if (!isLogin) {
        if (!data.name || !data.age || !data.country || !data.confirmPassword) {
            alert('Please fill in all required fields');
            return;
        }
        if (data.password !== data.confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        if (parseInt(data.age) < 13) {
            alert('You must be at least 13 years old to create an account');
            return;
        }
        const userData = {
            email: data.email,
            password: data.password,
            name: data.name,
            age: data.age,
            country: data.country
        };
        localStorage.setItem('user', JSON.stringify(userData));
        alert('Account created successfully! Please sign in.');
        toggleBtn.click();
    } else {
        const savedUser = JSON.parse(localStorage.getItem('user'));
        if (!savedUser || data.email !== savedUser.email || data.password !== savedUser.password) {
            alert('Invalid email or password');
            return;
        }
        alert('Login successful!');
        window.location.href = 'profile.html';
    }
});