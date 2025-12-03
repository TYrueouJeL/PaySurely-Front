import {defineStore} from "pinia";
import type {User} from "~~/types/User";

export const useUserStore = defineStore('users', {
    state: () => ({
        users: [] as Array<any>,
    }),
    actions: {
        async fetchUsers(): Promise<void> {
            try {
                const response = await fetch('http://localhost:4000/api/users');
                const data = await response.json();
                this.users = data.data.users;
            } catch (error) {
                console.error('Failed to fetch users:', error);
            }
        },
        async getUser(id: string): Promise<User> {
            try {
                const response = await fetch(`http://localhost:4000/api/users/${id}`);
                const data = await response.json();
                return data.data.user as User;
            } catch (error) {
                console.error('Failed to fetch user:', error);
                throw error;
            }
        },
        async getMe(): Promise<User> {
            try {
                const response = await fetch(`http://localhost:4000/api/users/me`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });
                const data = await response.json();
                return data.data.user as User;
            } catch (error) {
                console.error('Failed to fetch current user:', error);
                throw error;
            }
        }
    }
})