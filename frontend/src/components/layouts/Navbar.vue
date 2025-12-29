<template>
    <ul class="nav nav-underline mt-4 justify-content-center">
        <li class="nav-item">
            <router-link class="nav-link" to="/">
                <i class="bi bi-house-door"></i> Home
            </router-link>
        </li>
        <template v-if="authStore.isLoggedIn">
            <li class="nav-item" v-if="authStore.user?.role === 'seller'">
                <router-link class="nav-link" to="/upload">
                    <i class="bi bi-upload"></i> Upload
                </router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" to="/profile">
                    <i class="bi bi-person"></i> {{ authStore.user?.name }}
                </router-link>
            </li>
            <li class="nav-item">
                <button class="nav-link" 
                    @click="logoutUser"
                >
                    <i class="bi bi-person-fill-down"></i> Logout
                </button>
            </li>
            <li class="nav-item">
                <div class="form-check form-switch mt-2">
                    <input 
                        class="form-check-input" 
                        type="checkbox" 
                        role="switch" 
                        id="switchCheckDefault" 
                        :checked="authStore.user?.role === 'seller'"  
                        @change="handleRoleSwitch"  
                        :disabled="loading"
                    />
                    <label class="form-check-label" for="switchCheckDefault">
                        Switch to {{ getUserCurrentRole() }}
                    </label>
                </div>
            </li>
        </template>
        <template v-else>
            <li class="nav-item">
                <router-link class="nav-link" to="/login">
                    <i class="bi bi-person-fill-up"></i> Login
                </router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" to="/register">
                    <i class="bi bi-person-add"></i> Register
                </router-link>
            </li>
        </template>
        <li class="nav-item">
            <router-link class="nav-link" to="/cart">
                <i class="bi bi-bag-check"></i> Cart ({{cartStore.cartItems.length}})
            </router-link>
        </li>
        <li class="nav-item">
            <router-link class="nav-link" aria-disabled="true" to="/wishlist">
                <i class="bi bi-heart"></i> Wishlist ({{ wishlistStore.wishlist.length }})
            </router-link>
        </li>
    </ul>
</template>

<script setup>
    import axios from "axios"
    import { onMounted, ref } from "vue"
    import { useRouter } from "vue-router"
    import { useToast } from "vue-toastification"
    import { useAuthStore } from "../../stores/useAuthStore"
    import { API_BASE_URL, getConfig } from '../../config/api'
    import { useCartStore } from "../../stores/useCartStore"
    import { useWishlistStore } from "../../stores/useWishlistStore"

    const loading = ref(false)

    //define the store 
    const authStore = useAuthStore()
    const cartStore = useCartStore()
    const wishlistStore = useWishlistStore()

    //define the router
    const router = useRouter()
    
    //define the toast
    const toast = useToast()

    //get the logged in user
    const fetchCurrentUser = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/user`, getConfig(authStore.token))
            authStore.setCredentials({user: response.data.user, token: response.data.access_token})
        } catch (error) {
            if(error?.response?.status === 401) {
                authStore.logout()
                router.push('/login')
            }
            console.log(error)
        }
    }

    //logout the user
    const logoutUser = async () => {
        try {
            const response = await axios.post(`${API_BASE_URL}/user/logout`,{}, getConfig(authStore.token))

            authStore.logout()
            toast.success(response.data.message)
            router.push('/login')
        } catch (error) {
            console.log(error)
        }
    }

    const getUserCurrentRole = () => {
        return authStore.user?.role === 'buyer' ? 'seller' : 'buyer'
    }

    const handleRoleSwitch = async () => {
        const newRole = getUserCurrentRole()
        loading.value = true
        try {
            const response = await axios.post(`${API_BASE_URL}/switch/role`, 
                {
                    role: newRole
                }
            , getConfig(authStore.token))
            authStore.setCredentials({user: response.data.user, token: response.data.access_token})
            toast.success(response.data.message)
        } catch (error) {
            toast.error('Something went wrong please try again later.')
            console.log(error)
        }finally{
            loading.value = false
        }
    }

    //fetch the currently logged in user once the component is mounted
    onMounted(() => authStore.isLoggedIn && fetchCurrentUser())
</script>

<style scoped>
</style>