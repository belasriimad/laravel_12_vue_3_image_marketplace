<template>
    <div class="row my-4">
        <div class="col-md-12">
            <div class="card">
                <div class="card-body" v-if="wishlistStore.wishlist.length > 0">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in wishlistStore.wishlist" :key="item.id">
                                <td>{{ index += 1 }}</td>
                                <td>
                                    <img 
                                        :src="item.image_url" 
                                        class="fluid rounded"
                                        width="60"
                                        height="60"    
                                        :alt="item.title" 
                                    />
                                </td>
                                <td>
                                    <router-link :to="`image/${item.slug}`" class="btn btn-sm btn-link">
                                        {{ item.title }}
                                    </router-link>
                                </td>
                                <td>
                                    ${{ item.price }}
                                </td>
                                <td>
                                    <i 
                                        @click="wishlistStore.addToWishlist(item)"
                                        class="bi bi-cart-x text-danger"
                                    >
                                    </i>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="row mt-3" v-else>
                    <div class="col-md-6 mx-auto">
                        <div class="alert alert-info">
                            Your wishlist is empty!
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useWishlistStore } from "../../stores/useWishlistStore"

    const wishlistStore = useWishlistStore()
</script>

<style scoped>
    i {
        cursor: pointer;
    }
</style>