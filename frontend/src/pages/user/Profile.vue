<template>
    <div class="row mt-5">
        <div class="col-md-3">
            <div class="nav flex-column nav-pills me-3" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                <button class="nav-link active" id="v-pills-profile-tab" data-bs-toggle="pill" data-bs-target="#v-pills-profile" type="button" role="tab" aria-controls="v-pills-profile" aria-selected="false">Profile</button>
                <button class="nav-link" id="v-pills-purchases-tab" data-bs-toggle="pill" data-bs-target="#v-pills-purchases" type="button" role="tab" aria-controls="v-pills-purchases" aria-selected="true">Purchases</button>
                <button class="nav-link" id="v-pills-images-tab" data-bs-toggle="pill" data-bs-target="#v-pills-images" type="button" role="tab" aria-controls="v-pills-images" aria-selected="true">Images</button>
                <button class="nav-link" id="v-pills-earnings-tab" data-bs-toggle="pill" data-bs-target="#v-pills-earnings" type="button" role="tab" aria-controls="v-pills-earnings" aria-selected="false">Earnings</button>
                <button class="nav-link" id="v-pills-withdrawals-tab" data-bs-toggle="pill" data-bs-target="#v-pills-withdrawals" type="button" role="tab" aria-controls="v-pills-withdrawals" aria-selected="false">Withdrawals</button>
            </div>
        </div>
        <div class="col-md-9">
            <div class="tab-content" id="v-pills-tabContent">
                <div class="tab-pane fade show active" id="v-pills-profile" role="tabpanel" aria-labelledby="v-pills-profile-tab" tabIndex="0">
                    <div class="row">
                        <div class="col-md-6 mx-auto">
                            <ul class="list-group">
                                <li class="list-group-item border border-dark border-3 mb-1">
                                    <i class="bi bi-person"></i> {{ authStore.user?.name }}
                                </li>
                                <li class="list-group-item border border-dark border-3 mb-1">
                                    <i class="bi bi-envelope"></i> {{ authStore.user?.email }}
                                </li>                                
                                <li 
                                    v-if="authStore.user?.paypal_email"
                                    class="list-group-item border border-dark border-3 mb-1"
                                >
                                    <i class="bi bi-paypal"></i> {{ authStore.user?.paypal_email }}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="tab-pane fade" id="v-pills-purchases" role="tabpanel" aria-labelledby="v-pills-purchases-tab" tabIndex="0">
                    <UserPurchases />
                </div>
                <div class="tab-pane fade" id="v-pills-images" role="tabpanel" aria-labelledby="v-pills-images-tab" tabIndex="0">
                    <UserImages />
                </div>
                <div class="tab-pane fade" id="v-pills-earnings" role="tabpanel" aria-labelledby="v-pills-earnings-tab" tabIndex="0">
                    <UserEarnings />
                </div>
                <div class="tab-pane fade" id="v-pills-withdrawals" role="tabpanel" aria-labelledby="v-pills-withdrawals-tab" tabIndex="0">
                    <UserWithdrawals />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import UserPurchases from './partials/UserPurchases.vue'
    import UserImages from './partials/UserImages.vue'
    import UserEarnings from './partials/UserEarnings.vue'
    import UserWithdrawals from './partials/UserWithdrawals.vue'
    import { useAuthStore } from "../../stores/useAuthStore"
    
    const authStore = useAuthStore()

</script>

<style scoped>
</style>