<template>
    <div class="row my-4">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"
        />
        <div class="col-md-6 mx-auto">
            <div class="card">
                <div class="card-header text-center bg-white">
                    <h3 class="mt-2">
                        Upload your image
                    </h3>
                </div>
                <div class="card-body">
                    <RenderFormValidationErrors 
                        :validationErrors="data.validationErrors"
                    />
                    <form @submit.prevent="uploadImage">
                        <div 
                            id="dropzone"
                            class="rounded p-5 text-center"
                            @dragover.prevent
                            @dragleave.prevent
                            @drop.prevent="handleDrop"
                            @click="openFilePicker"
                        >
                            <label for="file-input" class="form-label mb-2">
                                Drag & Drop Your Image Here or Click to Select a File
                            </label>
                            <input 
                                type="file"
                                name="image"
                                id="file-input"
                                class="form-control"
                                accept="image/*"
                                hidden
                                @change="handleFileClick"
                                ref="fileInput"
                            />
                            <img 
                                v-if="data.image"
                                :src="data.image"
                                alt="preview" 
                                class="img-fluid mt-3 rounded shadow-sm"
                            />
                        </div>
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
                                v-model="data.fileInfo.title"
                            />
                        </div>
                        <div class="my-3">
                            <label for="description" class="form-label">
                                Description
                            </label>
                            <textarea 
                                rows="5" 
                                name="description" 
                                id="description" 
                                class="form-control"
                                v-model="data.fileInfo.description"
                                placeholder="Description"
                            ></textarea>
                        </div>
                        <div class="my-3">
                            <label for="category" class="form-label">
                                Category*
                            </label>
                            <select 
                                name="category" 
                                id="category" 
                                class="form-control"
                                v-model="data.fileInfo.category_id"
                            >
                                <option value="">Select category</option>
                                <option 
                                    v-for="category in categoryStore.categories"
                                    :key="category.id"
                                    :value="category.id"
                                >
                                    {{ category.name }}
                                </option>
                            </select>
                        </div>
                        <div class="my-3">
                            <label for="price" class="form-label">
                                Price*
                            </label>
                            <input 
                                type="number" 
                                name="price" 
                                id="price" 
                                min="1"
                                class="form-control"
                                v-model="data.fileInfo.price"
                                placeholder="Price*"
                            />
                        </div>
                        <button type="submit" class="btn btn-dark btn-sm">
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { reactive, ref, watch } from "vue"
    import axios from 'axios'
    import { useToast } from 'vue-toastification'
    import RenderFormValidationErrors from '../../components/layouts/RenderFormValidationErrors.vue'
    import Loading from 'vue-loading-overlay'
    import { useRouter } from "vue-router"
    import { useCategoryStore } from '../../stores/useCategoryStore'
    import { useAuthStore } from "../../stores/useAuthStore"
    import { API_BASE_URL, getConfig } from "../../config/api"

    const INITIAL_IMAGE_STATE = {
        fileSelected: '',
        title: '',
        description: '',
        price: '',
        category_id: ''
    }

    const data = reactive({
        image: null,
        validationErrors: null,
        fileInfo: INITIAL_IMAGE_STATE,
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const toast = useToast()
    const router = useRouter()

    const categoryStore = useCategoryStore()
    const authStore = useAuthStore()

    const fileInput = ref(null)

    const handleDrop = (e) => {
        handleFile(e.dataTransfer.files[0])
    }

    const handleFileClick = (e) => {
        handleFile(e.target.files[0])
        e.target.value = ''
    }

    const openFilePicker = () => {
        // Check if the ref has been mounted and is available
        if (fileInput.value) {
            fileInput.value.click() // Triggers the file selection dialog
        }
    }

    const handleFile = (file) => file && displayImage(file)

    const displayImage = (file) => {
        const reader = new FileReader()
        reader.onload = (e) => {
            data.image = e.target.result
            data.fileInfo = {
                ...data.fileInfo,
                fileSelected: file
            }
        }
        reader.readAsDataURL(file)
    }

    const uploadImage = async (e) => {
        e.preventDefault()
        data.validationErrors = null
        data.spinner.isLoading = true

        const formData = new FormData()
        formData.append('file', data.fileInfo.fileSelected)
        formData.append('title', data.fileInfo.title)
        formData.append('description', data.fileInfo.description)
        formData.append('price', data.fileInfo.price)
        formData.append('category_id', data.fileInfo.category_id)

        try {
            const response = await axios.post(`${API_BASE_URL}/images`, formData, getConfig(authStore.token, 'multipart/form-data'))
            authStore.setCredentials({user: response.data.user, token: response.data.access_token})
            toast.success(response.data.message)
            router.push('/')
        } catch (error) {
            if(error?.response?.status === 422) {
                data.validationErrors = error.response.data.errors
            }else {
                toast.error('Something went wrong please try again later.')
                console.log(error)
            }
        }finally {
            data.spinner.isLoading = false
        }
    }

    watch(
        () => authStore.user?.role,
        (role) => {
            if (role && role !== 'seller') {
                router.replace({ name: 'home' })
            }
        },
        { immediate: true }
    )

</script>

<style scoped>
#dropzone {
    background-color: #f8f9fa;
    border: 2px dashed #666;
    cursor: pointer;
    transition: background 0.3s, border-color 0.3s;
}

#dropzone label{
    cursor: pointer;
}

#dropzone:hover {
    background-color: #ffd3d3;
    border-color: #bfbfbf;
}
</style>