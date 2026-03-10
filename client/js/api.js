// Base URL for API
const BASE_URL = 'http://localhost:5000/api';

const API = {
    async request(url, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(`${BASE_URL}${url}`, {
                ...options,
                headers
            });

            const data = await response.json();

            if (!response.ok) {
                if(response.status === 401 && !url.includes('/login')) {
                    // unauthorized, force logout
                    localStorage.removeItem('token');
                    localStorage.removeItem('role');
                    window.location.href = '/client/index.html';
                }
                throw new Error(data.message || 'Something went wrong');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    get(url) {
        return this.request(url, { method: 'GET' });
    },

    post(url, data) {
        return this.request(url, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    put(url, data) {
        return this.request(url, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    delete(url) {
        return this.request(url, { method: 'DELETE' });
    }
};

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    window.location.href = '../login.html?role=student'; // Go to login
}
