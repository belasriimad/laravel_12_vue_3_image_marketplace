<template>
  <div class="row my-3">
    <div class="col-md-10 mx-auto">
        <ul class="list-group my-2"
            v-for="(errors, index) in validationErrors"
            :key="index"
        >
            <li class="list-group-item text-danger border-danger border-2 fw-bold"
                 v-for="(error, index) in errors"
                :key="index"
            >
                {{ error }}
            </li>
        </ul>
    </div>
  </div>
</template>

<script setup>
    //define the props
    const props = defineProps({
        validationErrors: {
            type: Object,
            required: false,
            default: null
        }
    })
</script>

<style scoped>
</style>