<template>
  <div class="row my-5">
     <loading 
        v-model:active="data.spinner.isLoading"
        :is-full-page="data.spinner.fullPage"
        :opacity="1"    
    />
    <div class="col-md-6 mx-auto">
        <div class="card border-dark border-2 border shadow rounded-0">
            <div class="card-header border-dark border-2 bg-white text-center mt-2">
                <h4>
                    Register
                </h4>
            </div>
            <div class="card-body">
                <RenderFormValidationErrors 
                    :validationErrors="data.validationErrors"
                />
                <form @submit.prevent="registerNewUser">
                    <div class="mb-3">
                        <label for="name" class="form-label fw-bold">Name*</label>
                        <input type="text" 
                            class="form-control border border-dark border-3 rounded-0"
                            name="name"
                            id="name"
                            v-model="data.user.name"    
                        >
                    </div>
                    <div class="mb-3">
                        <label for="email" class="form-label fw-bold">Email*</label>
                        <input type="email" 
                            class="form-control border border-dark border-3 rounded-0"
                            name="email"
                            id="email"
                            v-model="data.user.email"    
                        >
                    </div>
                    <div class="mb-3">
                        <label for="password" class="form-label fw-bold">Password*</label>
                        <input type="password" 
                            class="form-control border border-dark border-3 rounded-0"
                            name="password"
                            id="password"
                            v-model="data.user.password"    
                        >
                    </div>
                    <div class="mb-3">
                        <button type="submit" class="btn btn-dark rounded-0">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
            <div class="card-footer border-dark border-2 bg-white text-center mt-2">
                <span class="fw-bold">
                    You have already an account log in from
                </span>
                <router-link to="/login" class="text-danger fw-bold">
                    here
                </router-link>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
    import { onMounted, reactive } from "vue"
    import { useToast } from "vue-toastification"
    import { useRouter } from "vue-router"
    import RenderFormValidationErrors from "../../components/layouts/RenderFormValidationErrors.vue"
    import Loading from 'vue-loading-overlay'
    import axios from "axios"

    //define the toast
    const toast = useToast()

    //define the router
    const router = useRouter()

    //define the data object
    const data = reactive({
        user: {
            name: '',
            email: '',
            password: ''
        },
        validationErrors: null,
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    //register new user
    const registerNewUser = async () => {
        data.spinner.isLoading = true
        try {
            const resData = await axios.post(`http://127.0.0.1:8000/api/user/register`, data.user)
            toast.success(resData.data.message)
            router.push('/login')
        } catch (error) {
            if(error?.response?.status === 422) {
                data.validationErrors = error.response.data.errors
            }
            console.log(error)
        }finally {
            data.spinner.isLoading = false
        }
    }

    //clear the validation errors
    onMounted(() => data.validationErrors = null)
</script>

<style scoped>
</style>