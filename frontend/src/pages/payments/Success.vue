<template>
  <div class="row mt-5">
    <div class="col-md-6 mx-auto">
        <div :class="alertClass" class="alert">
            {{ data.message }}
        </div>
    </div>
  </div>
</template>

<script setup>
    import axios from "axios"
    import { computed, onMounted, reactive } from "vue"
    import { useRoute } from "vue-router"
    import { API_BASE_URL, getConfig } from "../../config/api"
    import { useAuthStore } from "../../stores/useAuthStore"
    import { useCartStore } from "../../stores/useCartStore"


    //define the store
    const authStore = useAuthStore()
    const cartStore = useCartStore()

    //define the route
    const route = useRoute()

    //define the data object
    const data = reactive({
        status: 'processing',
        message: 'Processing...'
    })

    //check if the payment is done successfully
    const paymentCheck = async () => {
        try {
            const sessionId = route.query.session_id

            const response = await axios.post(`${API_BASE_URL}/pay/check`, {
                session_id: sessionId,
                cartItems: cartStore.cartItems
            }, getConfig(authStore.token))

            if(response.data.error) {
                data.status = 'error'
                data.message = response.data.error
            }else {
                authStore.setCredentials({user: response.data.user, token: response.data.access_token})
                cartStore.clearCartItems()
                data.status = 'success'
                data.message = response.data.message
            }
        } catch (error) {
            data.status = 'error'
            data.message = 'Error verifying the payment try again later.'
            console.log(error)
        }
    }

    //compute the alert class
    const alertClass = computed(() => {
        if(data.status === 'success') return 'alert-success' 
        if(data.status === 'error') return 'alert-danger' 
        return 'alert-info'
    })

    //call the function when the component is mounted
    onMounted(() => paymentCheck())

</script>

<style scoped>
</style>