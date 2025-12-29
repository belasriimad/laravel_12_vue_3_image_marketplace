import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const useCartStore = defineStore('cart', {
    state: () => ({
        cartItems: []
    }),
    persist: true,
    actions: {
        addToCart(image) {
            let index = this.cartItems.findIndex(item => item.id === image.id)
            if(index !== -1) {
               toast.info('Image already added to your cart.')
            }else {
               this.cartItems.push(image)
               toast.success('Image added to your cart.')
            }
        },
        removeFromCart(image) {
            this.cartItems = this.cartItems.filter(item => item.id !== image.id)
            toast.info('Image removed from your cart.')
        },
        clearCartItems() {
            this.cartItems = []
            toast.info('Cart cleared.')
        },
        setCartItems(newCartItems) {
            this.cartItems = newCartItems
        } 
    },
})