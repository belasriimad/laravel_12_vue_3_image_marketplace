<template>
  <div class="row my-5">
    <loading 
        v-model:active="data.spinner.isLoading"
        :is-full-page="data.spinner.fullPage"
        :opacity="1"    
    />
    <div class="col-md-6 mx-auto">
        <div class="card border-dark border-2 border shadow rounded-0">
            <div class="card-header border-dark border-2 bg-white text-center mt-2">
                <h4>
                    Login
                </h4>
            </div>
            <div class="card-body">
                <RenderFormValidationErrors 
                    :validationErrors="data.validationErrors"
                />
                <form @submit.prevent="loginUser">
                    <div class="mb-3">
                        <label for="email" class="form-label fw-bold">Email*</label>
                        <input type="email" 
                            class="form-control border border-dark border-3 rounded-0"
                            name="email"
                            id="email"
                            v-model="data.user.email"    
                        >
                    </div>
                    <div class="mb-3">
                        <label for="password" class="form-label fw-bold">Password*</label>
                        <input type="password" 
                            class="form-control border border-dark border-3 rounded-0"
                            name="password"
                            id="password"
                            v-model="data.user.password"    
                        >
                    </div>
                    <div class="mb-3">
                        <button type="submit" class="btn btn-dark rounded-0">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
            <div class="card-footer border-dark border-2 bg-white text-center mt-2">
                <span class="fw-bold">
                    New user create your account from 
                </span>
                <router-link to="/register" class="text-danger fw-bold">
                    here
                </router-link>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
    import { onMounted, reactive } from "vue"
    import { useToast } from "vue-toastification"
    import { useRouter } from "vue-router"
    import RenderFormValidationErrors from "../../components/layouts/RenderFormValidationErrors.vue"
    import Loading from 'vue-loading-overlay'
    import { useAuthStore } from '../../stores/useAuthStore'
    import axios from "axios"
    import { useCartStore } from "../../stores/useCartStore"

    //define the toast
    const toast = useToast()

    //define the store 
    const authStore = useAuthStore()
    const cartStore = useCartStore()

    //define the router
    const router = useRouter()

    //define the data object
    const data = reactive({
        user: {
            email: '',
            password: ''
        },
        validationErrors: null,
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    //login users
    const loginUser = async () => {
        data.spinner.isLoading = true
        try {
            const resData = await axios.post(`http://127.0.0.1:8000/api/user/login`, data.user)
            authStore.setCredentials({user: resData.data.user, token: resData.data.access_token})
            filterUserCartItems(resData.data.user)
            toast.success(resData.data.message)
            router.push('/')
        } catch (error) {
            if(error?.response?.status === 422) {
                data.validationErrors = error.response.data.errors
            }
            console.log(error)
        }finally {
            data.spinner.isLoading = false
        }
    }

    const filterUserCartItems = (user) => {
        const ownedImages = user.images
        const purchasedImages = user.purchases
        const ownedImagesIds = ownedImages.map(img => img.id)
        const purchasedImagesIds = purchasedImages.map(purchase => purchase.image.id)
        const filteredCartItems = cartStore.cartItems.filter(item => !(ownedImagesIds.includes(item.id) || purchasedImagesIds.includes(item.id)))
        if(filteredCartItems.length !== cartStore.cartItems.length) {
            cartStore.setCartItems(filteredCartItems)
            toast.info('Cart updated we have removed your own or purchased images.')
        }
    }

    //clear the validation errors
    onMounted(() => data.validationErrors = null)
</script>

<style scoped>
</style>