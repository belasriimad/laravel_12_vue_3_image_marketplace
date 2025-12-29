<template>
    <div class="card mb-3">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"
        />
        <div class="card-header bg-white">
            <h5 class="mt-2">
                Images
            </h5>
        </div>
        <div class="card-body">
            <div
                v-if="authStore.user?.images?.length > 0"
                class="table-responsive"
            >
                <table
                    class="table table-bordered"
                >
                    <thead>
                        <tr>
                            <th scope="col">Image</th>
                            <th scope="col">Title</th>
                            <th scope="col">Price</th>
                            <th scope="col">Status</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr 
                            v-for="image in authStore.user.images"
                            :key="image.id"
                        >
                            <td scope="row">
                                <img 
                                    :src="image.image_url" 
                                    :alt="image.title" 
                                    width="80"
                                    height="80"
                                    class="img-fluid rounded"
                                />
                            </td>
                            <td>
                                <span
                                    v-if="data.editing.id === image.id && data.editing.field === 'title' "
                                >
                                    <input 
                                        type="text" 
                                        name="title" 
                                        id="title"
                                        class="form-control"
                                        v-model="data.editing.value"
                                    />
                                </span>
                                <span 
                                    v-else
                                    @click="handleEdit(image, 'title')"    
                                >
                                    {{ image.title }}
                                </span>
                            </td>
                            <td>
                                <span
                                    v-if="data.editing.id === image.id && data.editing.field === 'price' "
                                >
                                    <input 
                                        type="number" 
                                        name="price" 
                                        id="price"
                                        class="form-control"
                                        v-model="data.editing.value"
                                    />
                                </span>
                                <span 
                                    v-else
                                    @click="handleEdit(image, 'price')"
                                >
                                    ${{ image.price }}
                                </span>
                            </td>
                            <td>
                                <span 
                                    v-if="image.status === 'approved'"
                                    class="badge bg-success">
                                    {{ image.status }}
                                </span>
                                <span 
                                    v-else-if="image.status === 'rejected'"
                                    class="badge bg-danger">
                                    {{ image.status }}
                                </span>
                                <span 
                                    v-else
                                    class="badge bg-info">
                                    {{ image.status }}
                                </span>
                            </td>
                            <td>
                                <button 
                                    v-if="data.editing.id === image.id && data.editing.field && data.editing.value"
                                    class="btn btn-warning btn-sm"
                                    @click="updateImage(image)"
                                >
                                    <i class="bi bi-pencil"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="row" v-else>
                <div class="col-md-6 mx-auto">
                    <div class="alert alert-info">
                        No images yet!
                    </div>
                </div>
            </div>    
        </div>
    </div>
</template>

<script setup>
    import axios from 'axios'
    import { reactive } from 'vue'
    import { useToast } from 'vue-toastification'
    import { API_BASE_URL, getConfig } from '../../../config/api'
    import { useAuthStore } from '../../../stores/useAuthStore'
    import Loading from 'vue-loading-overlay'

    const data = reactive({
        editing: {
            id: null,
            field: "",
            value: ""
        },
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const toast = useToast()

    const authStore = useAuthStore()

    const handleEdit = (image, field) => {
        data.editing = {id: image.id, field, value: image[field]}
    }

    const updateImage = async (image) => {
        data.spinner.isLoading = true
        try {
            const response = await axios.put(`${API_BASE_URL}/images/${image.slug}/update`, 
                {
                    [data.editing.field]: data.editing.value
                },
                getConfig(authStore.token)
            )
            if(response.data.error) {
                toast.error(response.data.error)
            }else {
                authStore.setCredentials({user: response.data.user, token: response.data.access_token})
                toast.success(response.data.message)
            }
        } catch (error) {
            toast.error('Error while updating the image try again later.')
            console.log(error)
        } finally {
            data.editing = {
                id: null,
                field: "",
                value: ""
            }
            data.spinner.isLoading = false
        }
    }

</script>

<style scoped>
</style>