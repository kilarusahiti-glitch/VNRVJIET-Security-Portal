document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role') || 'student';

    const loginTitle = document.getElementById('login-title');
    const registerLink = document.getElementById('register-link-container');
    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');
    
    // UI Updates
    if (role === 'student') {
        loginTitle.innerText = 'Student Login';
        registerLink.style.display = 'block';
    } else if (role === 'mentor') {
        loginTitle.innerText = 'Mentor Login';
    } else if (role === 'admin') {
        loginTitle.innerText = 'Admin Login';
    } else {
        loginTitle.innerText = 'Login';
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        errorMsg.innerText = '';

        try {
            const data = await API.post(`/auth/${role}/login`, { email, password });
            
            // On success
            localStorage.setItem('token', data.token);
            localStorage.setItem('role', role);
            if (role === 'student') localStorage.setItem('user', JSON.stringify(data.student));
            if (role === 'mentor') localStorage.setItem('user', JSON.stringify(data.mentor));
            if (role === 'admin') localStorage.setItem('user', JSON.stringify({ name: 'Admin' }));

            // Redirect
            window.location.href = `./pages/${role}/dashboard.html`;
        } catch (error) {
            errorMsg.innerText = error.message;
        }
    });
});
