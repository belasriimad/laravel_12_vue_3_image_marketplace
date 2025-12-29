import { defineStore } from 'pinia'
import { useToast } from 'vue-toastification'

const toast = useToast()

export const useWishlistStore = defineStore('wishlist', {
    state: () => ({
        wishlist: []
    }),
    persist: true,
    actions: {
        addToWishlist(image) {
            let index = this.wishlist.findIndex(item => item.id === image.id)
            if(index !== -1) {
               this.wishlist = this.wishlist.filter(item => item.id !== image.id)
               toast.info('Image removed from your wishlist.')
            }else {
               this.wishlist.push(image)
               toast.success('Image added to your wishlist.')
            }
        }
    }
})