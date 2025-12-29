import { defineStore } from 'pinia'

export const useAuthStore = defineStore('user', {
    state: () => ({ 
        user: null,
        isLoggedIn: false,
        token: ''
    }),
    persist: true,
    actions: {
        setCredentials(userData) {
            const { user, token } = userData
            this.user = user 
            this.token = token
            this.isLoggedIn = true
        },
        logout() {
            this.user = null 
            this.token = ''
            this.isLoggedIn = false
        },
    },
})