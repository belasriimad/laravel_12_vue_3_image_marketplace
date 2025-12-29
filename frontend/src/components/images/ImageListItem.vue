<template>
    <div class="masonry-item">
        <div class="card border-0 shadow-sm overflow-hidden position-relative">
            <img 
                :src="image.image_url" 
                :alt="image.title" 
                class="card-img-top rounded"
            />
            <button 
                @click="wishlistStore.addToWishlist(image)"
                :class="imageAlreadyInWishList(image) ? 'bg-danger text-white' : ''"
                class="btn btn-light btn-sm heart-btn position-absolute top-0 end-0 m-2">
                <i class="bi bi-heart"></i>
            </button>
            <div class="card-img-overlay d-flex flex-column justify-content-end p-2 overlay">
                <span class="badge bg-secondary mb-2 text-white">
                    {{ image.category.name }}
                </span>
                <h6 class="text-white fw-bold mb-1">
                    {{ image.title }}
                </h6>
                <span v-if="calculateImageReviewsAvg() > 0">
                    <!-- average rating here -->
                    <star-rating 
                        read-only
                        :show-rating="false"
                        :star-size="24"
                        :rating="calculateImageReviewsAvg()" 
                    >
                    </star-rating>
                </span>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="text-white fw-bold">
                        ${{ image.price }}
                    </span>
                    <router-link :to="`image/${image.slug}`" class="btn btn-sm btn-light">
                        View
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import StarRating from 'vue-star-rating'
    import { useReviewStore } from '../../stores/useReviewStore'
    import { useWishlistStore } from '../../stores/useWishlistStore'

    const reviewStore = useReviewStore()
    const wishlistStore = useWishlistStore()

    const props = defineProps({
        image: {
            type: Object,
            required: true
        }
    })

    const calculateImageReviewsAvg = () => {
        let average = props.image?.reviews?.reduce((acc, review) => acc += Number(review.rating) / reviewStore.reviews?.length, 0)
        return average > 0 ? Number(average.toFixed(1)) : 0
    }

    const imageAlreadyInWishList = (image) => {
        return wishlistStore.wishlist.find(item => item.id === image.id)
    }
</script>

<style scoped>
</style>