import { defineStore } from 'pinia'

export const useReviewStore = defineStore('reviews', {
    state: () => ({
        reviews: [],
        selectedReview: null
    }),
    persist: true,
    actions: {
        setReviews(reviews) {
            this.reviews = reviews
        },      
        setSelectedReview(review) {
            this.selectedReview = review
        },  
        clearSelectedReview() {
            this.selectedReview = null 
        },
        removeReview(review) {
            this.reviews = this.reviews.filter(item => item.id !== review.id)
        }
    },
})