import {defineStore} from "pinia";
import axios from "axios";
import type { User } from "~~/types/User"

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as User | null,
        token: null as string | null,
    }),
    actions: {
        async login(email: string, password: string): Promise<boolean> {
            try {
                const response = await axios.post('http://localhost:4000/api/auth/login', { email, password });

                // Accès correct selon AuthResponse
                const user = response.data?.data?.user as User;
                const token = response.data?.data?.token as string;

                if (user && token) {
                    this.user = user;
                    this.token = token;

                    localStorage.setItem('token', token);
                    localStorage.setItem('user', JSON.stringify(user));

                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    return true;
                } else {
                    console.error('Login response is missing token or user');
                    return false;
                }
            } catch (error) {
                console.error('Login failed:', error);
                return false;
            }
        },

        async register(username: string, email: string, password: string): Promise<boolean> {
            try {
                const response = await axios.post('http://localhost:4000/api/auth/register', { username, email, password });
                console.log(username, email, password);
                console.log(response.data?.data?.user);

                // Accès correct selon AuthResponse
                const user = response.data?.data?.user as User;
                const token = response.data?.data?.token as string;

                if (user && token) {
                    this.user = user;
                    this.token = token;

                    localStorage.setItem('token', token);
                    localStorage.setItem('user', JSON.stringify(user));

                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    return true;
                } else {
                    console.error('Register response is missing token or user');
                    return false;
                }
            } catch (error: any) {
                // Affiche les erreurs détaillées du backend
                if (error.response?.data?.message) {
                    console.error('Registration failed:', error.response.data.message);
                } else {
                    console.error('Registration failed:', error);
                }
                return false;
            }
        },

        logout() {
            this.user = null;
            this.token = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete axios.defaults.headers.common['Authorization'];
        },

        initialize() {
            const token = localStorage.getItem('token');
            const userString = localStorage.getItem('user');

            if (token && userString) {
                this.token = token;
                try {
                    this.user = JSON.parse(userString) as User;
                } catch (e) {
                    console.error('Failed to parse user from localStorage', e);
                    this.user = null;
                }
                axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
            }
        }
    },
})
