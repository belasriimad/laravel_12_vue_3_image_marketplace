<template>
    <div class="my-4">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"
        />
        <div class="row" v-if="data?.image">
            <div class="col-md-8 mb-2">
                <div class="card card-border-0 shadow-sm p-3">
                    <div class="image-container position-relative">
                        <img 
                            :src="data.image.image_url" 
                            :alt="data.image.title" 
                            class="img-fluid rounded"
                        />
                        <button 
                            class="btn btn-light btn-sm heart-btn position-absolute top-0 end-0 m-2"
                            @click="wishlistStore.addToWishlist(data.image)"
                            :class="imageAlreadyInWishList(data.image) ? 'bg-danger text-white' : ''"
                        >
                            <i class="bi bi-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card border-0 shadow-sm p-3">
                    <h4 class="fw-bold mb-2">
                        {{ data.image.title }}
                    </h4>
                    <div class="my-2 d-flex justify-content-between align-items-center">
                        <span 
                            v-if="calculateImageReviewsAvg > 0"
                            class="d-flex align-items-center">
                            <!-- average rating here -->
                            <star-rating 
                                read-only
                                :show-rating="false"
                                :star-size="24"
                                :rating="calculateImageReviewsAvg" 
                            >
                            </star-rating>
                            <i className="fw-bold ms-2">
                                {{ calculateImageReviewsAvg }}
                            </i>
                        </span>
                        <span 
                            v-if="reviewStore.reviews?.length > 0"
                            className="fw-bold">
                            <i>
                                {{ reviewStore.reviews.length }}
                                {{ reviewStore.reviews.length > 1 ? 'Reviews' : 'Review' }}
                            </i>
                        </span>
                    </div>
                    <span class="badge bg-secondary mb-2 text-white">
                        {{ data.image.category.name }}
                    </span>
                    <p class="text-muted mb-3">
                        {{ data.image.description }}
                    </p>
                    <span class="fw-bold">
                        Upload date: <i>{{ data.image.created_at }}</i>
                    </span>
                    <h5 class="fw-bold mt-3 text-danger">
                        ${{ data.image.price }}
                    </h5>
                    <p class="my-2">
                        <span class="fw-bold">
                            {{ data.image.width }}
                        </span>
                        <span class="mx-1">
                            x
                        </span>
                        <span class="fw-bold me-1">
                            {{ data.image.height }}
                        </span>
                        pixels <i class="bi bi-dot"></i> {{ data.image.extension.toUpperCase() }}
                    </p>
                    <!-- render buttons here -->
                    <button class="btn btn-secondary w-100"
                        v-if="checkIfUserBoughtImage()"
                        @click="downloadImage"
                    >
                        <i class="bi bi-download me-2"></i> Download
                    </button>
                    <button 
                        v-else
                        class="btn btn-primary w-100"
                        @click="cartStore.addToCart({
                            id: data.image.id,
                            seller_id: data.image.seller.id,
                            title: data.image.title,
                            file_path: data.image.image_url,
                            price: data.image.price,
                            qty: 1
                        })"
                        :disabled="data.image?.seller?.id === authStore.user?.id || authStore.user?.role === 'seller'"
                    >
                        <i class="bi bi-cart me-2"></i> Add to cart
                    </button>
                    <div class="mt-4 border-top pt-3">
                        <p class="small-text-muted mb-1">Photographer</p>
                        <div class="fw-semibold d-flex justify-content-between">
                            <p class="d-flex justify-content-start gap-2">
                                <span>
                                    <i class="bi bi-person"></i> {{ data.image.seller.name }}
                                </span>
                                <span>
                                    <i class="bi bi-image"></i> {{ data.image.seller.image_count }}
                                </span>
                            </p>
                            <span>
                                <i class="bi bi-download"></i> {{ data.image.downloads }}
                            </span>
                        </div>
                    </div>
                </div>
                <!-- review list here -->
                <ReviewsList />
                <!-- add update review form here -->
                <AddUpdateReview 
                    v-if="authStore.isLoggedIn && checkIfUserBoughtImage()" 
                    :image="data.image"
                />
            </div>
        </div>
        <div class="row" v-else-if="data.error">
            <div className="col-md-6 mx-auto">
                <div className="alert alert-danger">
                    {{ data.error }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import axios from "axios"
    import { computed, onMounted, reactive } from "vue"
    import { useRoute } from 'vue-router'
    import Loading from 'vue-loading-overlay'
    import { useCartStore } from "../../stores/useCartStore"
    import { useAuthStore } from "../../stores/useAuthStore"
    import { API_BASE_URL, getConfig } from "../../config/api"
    import AddUpdateReview from '../../components/reviews/AddUpdateReview.vue'
    import ReviewsList from '../../components/reviews/ReviewsList.vue'
    import { useReviewStore } from "../../stores/useReviewStore"
    import StarRating from 'vue-star-rating'
    import { useWishlistStore } from '../../stores/useWishlistStore'

    const data = reactive({
        image: null,
        error: '',
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const { params } = useRoute()

    const authStore = useAuthStore()
    const cartStore = useCartStore()
    const reviewStore = useReviewStore()
    const wishlistStore = useWishlistStore()

    const checkIfUserBoughtImage = () => {
        return authStore.user?.purchases?.some(purchase => purchase.image.id === data?.image?.id)
    }

    const getImageBySlug = async () => {
        data.error = ''
        data.spinner.isLoading = true
        try {
            const response = await axios.get(`${API_BASE_URL}/images/${params.slug}`)
            data.image = response.data.data
            reviewStore.setReviews(response.data.data.reviews)
        } catch (error) {
            if(error.response.status === 404) {
                data.error = 'Image not found.'
            }else {
                data.error = 'Error while fetching the image refresh the page again.'
                console.log(error)
            }
        }finally {
            data.spinner.isLoading = false
        }
    } 

    const downloadImage = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/images/${params.slug}/download`, 
                {
                    responseType: 'blob',
                    ...getConfig(authStore.token, `image/${data.image.extension}`)
                }
            )
            const url = window.URL.createObjectURL(new Blob([response.data]))
            const link = document.createElement('a')
            link.href = url 
            link.setAttribute('download', `${data.image.title}.${data.image.extension}`)
            document.body.appendChild(link)
            link.click()
            link.remove()
        } catch (error) {
            if(error?.response?.status === 404) {
                data.error = 'Image not found.'
            }else {
                data.error = 'Error while downloading the image try again later.'
                console.log(error)
            }
        }
    }

    const calculateImageReviewsAvg = computed(() => {
        let average = reviewStore.reviews?.reduce((acc, review) => acc += Number(review.rating) / reviewStore.reviews?.length, 0)
        return average > 0 ? Number(average.toFixed(1)) : 0
    })

    const imageAlreadyInWishList = (image) => {
        return wishlistStore.wishlist.find(item => item.id === image.id)
    }

    onMounted(() => getImageBySlug())
</script>

<style scoped>
</style>