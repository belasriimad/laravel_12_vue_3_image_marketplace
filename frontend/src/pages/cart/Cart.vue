<template>
    <div class="row my-4">
        <div class="col-md-12">
            <div class="card">
                <div class="card-body" v-if="cartStore.cartItems.length > 0">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Subtotal</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in cartStore.cartItems" :key="item.id">
                                <td>{{ index += 1 }}</td>
                                <td>
                                    <img 
                                        :src="item.file_path" 
                                        class="fluid rounded"
                                        width="60"
                                        height="60"    
                                        :alt="item.title" 
                                    />
                                </td>
                                <td>
                                    {{ item.title }}
                                </td>
                                <td>
                                    {{ item.qty }}
                                </td>
                                <td>
                                    ${{ item.price }}
                                </td>
                                <td>
                                    ${{ item.price * item.qty }} 
                                </td>
                                <td>
                                    <i 
                                        @click="cartStore.removeFromCart(item)"
                                        class="bi bi-cart-x text-danger"
                                    >
                                    </i>
                                </td>
                            </tr>
                            <tr>
                                <th colSpan="3" class="text-center">
                                    Total
                                </th>
                                <td colSpan="3" class="text-center">
                                    <span class="badge bg-danger rounded-pill p-2">
                                        ${{ cartStore.cartItems.reduce((acc,item) => acc += item.price * item.qty, 0) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="my-3 d-flex justify-content-end">
                        <div class="mt-2">
                            <router-link to="/" class="btn btn-dark">
                                Continue Shopping
                            </router-link>
                            <button class="btn btn-danger mx-2" v-if="authStore.isLoggedIn"
                                @click="checkout"
                            >
                                Checkout 
                            </button>
                            <router-link to="/login" class="btn btn-danger mx-1" v-else>
                                Checkout
                            </router-link>
                        </div>
                    </div>
                </div>
                <div class="row mt-3" v-else>
                    <div class="col-md-6 mx-auto">
                        <div class="alert alert-info">
                            Your cart is empty!
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import axios from "axios"
    import { useToast } from "vue-toastification"
    import { API_BASE_URL, getConfig } from "../../config/api"
    import { useAuthStore } from "../../stores/useAuthStore"
    import { useCartStore } from "../../stores/useCartStore"

    const cartStore = useCartStore()
    const authStore = useAuthStore()

    const toast = useToast()


    const checkout = async () => {
        try {
            const response = await axios.post(`${API_BASE_URL}/pay/order`, 
                {
                    cartItems: cartStore.cartItems
                },
                getConfig(authStore.token)
            )
            window.location.href = response.data.url
        } catch (error) {
            toast.error('Something went wrong please try again later.')
            console.log(error)
        }
    }
</script>

<style scoped>
    i {
        cursor: pointer;
    }   
</style>