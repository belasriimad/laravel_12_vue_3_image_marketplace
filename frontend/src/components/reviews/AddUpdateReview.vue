<template>
    <div class="row my-4">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"
        />
        <div class="col-md-12">
            <div class="card">
                <div class="card-header text-center bg-white">
                    <h3 class="mt-2">
                        {{ reviewStore.selectedReview ? 'Edit' : 'Add'}} Review
                    </h3>
                </div>
                <div class="card-body">
                    <form @submit.prevent="reviewStore.selectedReview ? updateReview() : addReview()">
                        <div class="my-3">
                            <label for="title" class="form-label">
                                Title*
                            </label>
                            <input 
                                type="text" 
                                name="title" 
                                id="title" 
                                class="form-control"
                                placeholder="Title*"
                                v-model="data.review.title"
                            />
                        </div>
                        <div class="my-3">
                            <label for="body" class="form-label">
                                Content*
                            </label>
                            <textarea 
                                rows="5" 
                                name="body" 
                                id="body" 
                                class="form-control"
                                placeholder="body"
                                v-model="data.review.body"
                            ></textarea>
                        </div>
                        <div class="mb-3">
                            <star-rating 
                                v-model:rating="data.review.rating"
                                @update:rating="setRating"
                                :show-rating="false"    
                            >
                            </star-rating>
                        </div>
                        <button 
                            type="submit" 
                            class="btn btn-sm"
                            :class="data.selectedReview ? 'btn-warning' : 'btn-dark'"
                            :disabled="!data.review.title || !data.review.body || data.review.rating === 0 || data.spinner.isLoading"    
                        >
                            Submit
                        </button>
                        <button 
                            v-if="reviewStore.selectedReview"
                            class="btn btn-danger btn-sm mx-2"
                            :disabled="data.spinner.isLoading"
                            @click="reviewStore.clearSelectedReview"
                        >
                                Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { onMounted, reactive, watch } from "vue"
    import { useAuthStore } from "../../stores/useAuthStore"
    import { useReviewStore } from '../../stores/useReviewStore'
    import Loading from 'vue-loading-overlay'
    import { API_BASE_URL, getConfig } from "../../config/api"
    import axios from "axios"
    import { useToast } from "vue-toastification"
    import StarRating from 'vue-star-rating'

    const data = reactive({
        review: {
            image_id: null,
            user_id: null,
            title: '',
            body: '',
            rating: 0
        },
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const authStore = useAuthStore()
    const reviewStore = useReviewStore()

    const toast = useToast()

    const props = defineProps({
        image: {
            type: Object,
            required: true
        }
    })

    const setRating = (number) => {
        data.review.rating = number
    }

    const addReview = async () => {
        data.spinner.isLoading = true
        try {
            const response = await axios.post(`${API_BASE_URL}/review/store`, data.review, 
                getConfig(authStore.token))
            if(response.data.error) {
                toast.error(response.data.error)
            }else {
                toast.success(response.data.message)
            }
        } catch (error) {
            toast.error('Error while adding the review try again later.')
            console.log(error)
        }finally {
            data.spinner.isLoading = false
            clearReviewData()
        }
    }

    const updateReview = async () => {
        data.spinner.isLoading = true
        try {
            const response = await axios.put(`${API_BASE_URL}/review/update`, 
                data.review, getConfig(authStore.token))
            if(response.data.error) {
                toast.error(response.data.error)
            }else {
                reviewStore.removeReview(reviewStore.selectedReview)
                toast.success(response.data.message)
            }
        } catch (error) {
            toast.error('Error while updating the review try again later.')
            console.log(error)
        }finally {
            data.spinner.isLoading = false
            clearReviewData()
        }
    }

    const clearReviewData = () => {
        if(reviewStore.selectedReview) {
            reviewStore.clearSelectedReview()
        }
        data.review = {
            image_id: props.image.id,
            user_id: authStore.user.id,
            title: '',
            body: '',
            rating: 0
        }
    }

   watch(
        () => reviewStore.selectedReview,
        (review) => {
            if (review) {
                data.review = {
                    image_id: review.image.id,
                    user_id: review.user.id,
                    title: review.title,
                    body: review.body,
                    rating: review.rating
                }
            } else {
                clearReviewData()
            }
        },
        { immediate: true }
    )
</script>

<style scoped>
</style>