<template>
    <div class="row my-2">
        <div class="col-md-12">
            <div class="card">
                <div class="card-header bg-white text-center">
                    <h5 class="mt-2">
                        Reviews ({{ reviewStore.reviews?.length }})
                    </h5>
                </div>
                <div class="card-body">
                    <ul class="list-group my-3">
                        <div v-if="reviewStore.reviews?.length > 0">    
                            <ReviewListItem 
                                v-for="review in reviewStore.reviews"
                                :review="review"
                                :key="review.id"
                            />
                        </div>
                        <div 
                            v-else
                            class="alert alert-info"
                        >
                            No reviews yet!
                        </div>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import ReviewListItem from './ReviewListItem.vue'
    import { useReviewStore } from "../../stores/useReviewStore"

    const reviewStore = useReviewStore()
</script>

<style scoped>
</style>