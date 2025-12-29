<template>
    <li 
        class="list-group-item bg-light d-flex justify-content-start
            align-items-center p-2 mb-2 rounded shadow-sm"
    >
        <div class="me-2">
            <i class="bi bi-person h1"></i>
        </div>
        <div class="d-flex flex-column">
            <h6><i>{{ review?.title }}</i></h6>
            <p class="m-0">{{ review?.body }}</p>
            <star-rating 
                read-only
                :show-rating="false"
                :star-size="24"
                :rating="review.rating" 
            >
            </star-rating>
            <div>
                <span class="fw-bold">
                    {{ review?.user?.name }} <i class="text-danger">{{ review?.created_at }}</i>
                </span>
            </div>
        </div>
        <div 
            v-if="review?.user?.id === authStore.user?.id"
            class="dropdown ms-auto">
            <i class="bi bi-three-dots-vertical"
                data-bs-toggle="dropdown"
            ></i>
            <ul class="dropdown-menu">
                <li>
                    <span 
                        class="dropdown-item"
                        @click="reviewStore.setSelectedReview(review)"
                    >
                        <i class="bi bi-pen mx-2 text-warning"></i> Update
                    </span>
                </li>
                <li>
                    <span 
                        class="dropdown-item"
                        @click="deleteReview(review)"
                    >
                        <i class="bi bi-trash mx-2 text-danger"></i> Delete
                    </span>
                </li>
            </ul>
        </div>
    </li>
</template>

<script setup>
    import { useAuthStore } from "../../stores/useAuthStore"
    import StarRating from 'vue-star-rating'
    import { useReviewStore } from "../../stores/useReviewStore"
    import { API_BASE_URL, getConfig } from "../../config/api"
    import axios from "axios"
    import { useToast } from "vue-toastification"

    const authStore = useAuthStore()
    const reviewStore = useReviewStore()

    const toast = useToast()

    const props = defineProps({
        review: {
            type: Object,
            required: true
        }
    })

    const deleteReview = async (review) => {
        if(confirm('Are you sure?')) {
            try {
                const response = await axios.post(`${API_BASE_URL}/review/delete`, 
                    {
                        image_id: review.image.id
                    }    
                , getConfig(authStore.token))
                if(response.data.error) {
                    toast.error(response.data.error)
                }else {
                    reviewStore.removeReview(review)
                    reviewStore.clearSelectedReview()
                    toast.success(response.data.message)
                }
            } catch (error) {
                toast.error('Error while deleting the review try again later.')
                console.log(error)
            }
        }
    }

</script>

<style scoped>
    .dropdown-item {
        cursor: pointer;
    }
</style>