<template>
   <div class="card mb-3">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"    
        />
        <div class="card-header bg-white">
            <h5 class="mt-2">
                Earnings
            </h5>
        </div>
        <div class="card-body">
            <div
                class="table-responsive"
            >
                <table
                    class="table table-bordered"
                >
                    <thead>
                        <tr>
                            <th scope="col">Total Earned</th>
                            <th scope="col">Total Withdrawn</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td scope="row">
                                ${{ authStore.user?.earnings?.total_earned || 0 }}
                            </td>
                            <td>
                                ${{ authStore.user?.earnings?.total_withdrawn || 0 }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="row">
                <RenderFormValidationErrors
                    :validationErrors="data.validationErrors"
                />
                <form 
                    @submit.prevent="withdrawEarnings"
                    class="col-md-6"
                >
                    <div v-if="!authStore.user?.paypal_email">
                        <input 
                            type="email" 
                            name="paypal_email" 
                            id="paypal_email" 
                            class="form-control"
                            v-model="data.paypalEmail"
                            placeholder="Paypal Email"
                        />
                    </div>
                    <button 
                        type="submit"
                        class="btn btn-danger btn-sm mt-2"
                        :disabled="!authStore.user?.earnings || authStore.user?.earnings.total_earned === 0"
                    >
                        <i class="bi bi-box-arrow-down"></i> Withdraw
                    </button>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup>
    import axios from "axios"
    import { onMounted, reactive } from "vue"
    import { useToast } from "vue-toastification"
    import { API_BASE_URL, getConfig } from "../../../config/api"
    import { useAuthStore } from "../../../stores/useAuthStore"
    import RenderFormValidationErrors from '../../../components/layouts/RenderFormValidationErrors.vue'
    import Loading from 'vue-loading-overlay'

    const data = reactive({
        paypalEmail: '',
        validationErrors: null,
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const toast = useToast()

    const authStore = useAuthStore()

     const withdrawEarnings = async (e) => {
        e.preventDefault()
        data.validationErrors = null
        data.spinner.isLoading = true
        try {
            const response = await axios.post(`${API_BASE_URL}/withdraw`, 
                {
                    paypal_email: data.paypalEmail
                },
                getConfig(authStore.token)
            )
            if(response.data.error) {
                toast.error(response.data.error)
            }else {
                data.paypalEmail = ''
                authStore.setCredentials({user: response.data.user, token: response.data.access_token})
                toast.success(response.data.message)
            }
        } catch (error) {
            if(error?.response?.status === 422) {
                data.validationErrors = error.response.data.errors
            }else {
                toast.error('Error while withdrawing the earnings try again later.')
                console.log(error)
            }
        }finally{
            data.spinner.isLoading = false
        }
    }


    onMounted(() => {
        if(authStore.user.paypal_email) {
            data.paypalEmail = authStore.user.paypal_email
        }
    })
</script>

<style scoped>
</style>