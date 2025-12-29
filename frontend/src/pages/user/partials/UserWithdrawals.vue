<template>
    <div class="card mb-3">
        <div class="card-header bg-white">
            <h5 class="mt-2">
                Withdrawals
            </h5>
        </div>
        <div class="card-body">
            <div
                v-if="authStore.user?.withdrawals?.length > 0"
                class="table-responsive"
            >
                <table
                    class="table table-bordered"
                >
                    <thead>
                        <tr>
                            <th scope="col">Amount</th>
                            <th scope="col">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr 
                            v-for="withdrawal in authStore.user.withdrawals"
                            :key="withdrawal.id"
                        >
                            <td>
                                ${{ withdrawal.amount }}
                            </td>
                            <td>
                                <span 
                                    v-if="withdrawal.status === 'approved'"
                                    class="badge bg-success">
                                    {{ withdrawal.status }}
                                </span>
                                <span 
                                    v-else-if="withdrawal.status === 'rejected'"
                                    class="badge bg-danger">
                                    {{ withdrawal.status }}
                                </span>
                                <span 
                                    v-else
                                    class="badge bg-info">
                                    {{ withdrawal.status }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="row" v-else>
                <div class="col-md-6 mx-auto">
                    <div class="alert alert-info">
                        No withdrawals yet!
                    </div>
                </div>
            </div>    
        </div>
    </div>
</template>

<script setup>
    import { useAuthStore } from '../../../stores/useAuthStore'

    const authStore = useAuthStore()
</script>

<style scoped>
</style>