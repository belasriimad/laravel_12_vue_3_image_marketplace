<template>
    <div class="card mb-3">
        <div class="card-header bg-white">
            <h5 class="mt-2">
                Purchases
            </h5>
        </div>
        <div class="card-body">
            <div
                v-if="authStore.user?.purchases?.length > 0"
                class="table-responsive"
            >
                <table
                    class="table table-bordered"
                >
                    <thead>
                        <tr>
                            <th scope="col">Image</th>
                            <th scope="col">Title</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr 
                            v-for="purchase in authStore.user.purchases"
                            :key="purchase.id"
                        >
                            <td scope="row">
                                <img 
                                    :src="purchase.image.image_url" 
                                    :alt="purchase.image.title" 
                                    width="80"
                                    height="80"
                                    class="img-fluid rounded"
                                />
                            </td>
                            <td>{{ purchase.image.title }}</td>
                            <td>
                                <button class="btn btn-secondary btn-sm"
                                    @click="downloadImage(purchase.image)"
                                >
                                    <i class="bi bi-download"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="row" v-else>
                <div class="col-md-6 mx-auto">
                    <div class="alert alert-info">
                        No purchases yet!
                    </div>
                </div>
            </div>    
        </div>
    </div>
</template>

<script setup>
    import axios from "axios"
    import { useToast } from "vue-toastification"
    import { API_BASE_URL, getConfig } from "../../../config/api"
    import { useAuthStore } from "../../../stores/useAuthStore"

    const authStore = useAuthStore()
    const toast = useToast()

    const downloadImage = async (image) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/images/${image.slug}/download`, 
                {
                    responseType: 'blob',
                    ...getConfig(authStore.token, `image/${image.extension}`)
                }
            )
            const url = window.URL.createObjectURL(new Blob([response.data]))
            const link = document.createElement('a')
            link.href = url 
            link.setAttribute('download', `${image.title}.${image.extension}`)
            document.body.appendChild(link)
            link.click()
            link.remove()
        } catch (error) {
            if(error?.response?.status === 404) {
                toast.error('Image not found.')
            }else {
                toast.error('Error while downloading the image try again later.')
                console.log(error)
            }
        }
    }

</script>

<style scoped>
</style>