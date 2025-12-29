<template>
    <div class="mb-3">
        <nav class="nav nav-pills flex-column flex-sm-row">
            <button 
                class="flex-sm-fill text-sm-center nav-link mx-1 mb-1"
                :class="filters.category_id === category.id ? 'bg-danger text-white rounded-0' : 'bg-secondary rounded text-white'"
                v-for="category in categoryStore.categories"
                :key="category.id"
                @click="toggleFilter('category_id', category.id, 'filterImages')"
            >
                {{ category.name }}
            </button>
        </nav>
        <nav class="nav nav-pills flex-column flex-sm-row">
            <button 
                class="flex-sm-fill text-sm-center nav-link mx-1 mb-1 bg-secondary rounded text-white"
                :class="filters.extension === extension ? 'bg-danger text-white rounded-0' : 'bg-secondary rounded text-white'"
                v-for="(extension, index) in extensions"
                :key="index"
                @click="toggleFilter('extension', extension, 'filterImages')"
            >
                {{ extension }}
            </button>
        </nav>
        <div class="row my-3">
            <div class="col-md-6 mb-2">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                            <div class="flex-grow-1">
                                <label htmlFor="price" class="form-label fw-bold">
                                    Show images priced up to: <span class="text-danger">${{data.chosenPrice}}</span>
                                </label>
                                <input 
                                    type="range" 
                                    name="price" 
                                    id="price"
                                    class="form-range"
                                    min="0"
                                    max="1000"
                                    step="1"
                                    v-model="data.chosenPrice"
                                />
                                <p v-if="props.filters.price > 0">
                                    <i class="text-muted">
                                        Set the price to 0 and click apply to show all the images.
                                    </i>
                                </p>
                            </div>
                            <button class="btn btn-dark btn-sm"
                                @click="toggleFilter('price', data.chosenPrice, 'filterImages')"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card">
                    <div class="card-body">
                        <div class="d-flex align-items-center justify-content-center gap-2 mb-1">
                            <div class="flex-grow-1">
                                <input
                                    type="search"
                                    name="search" 
                                    id="search" 
                                    class="form-control"
                                    placeholder="Search by title..."
                                    v-model="data.searchTerm"
                                />
                            </div>
                            <button 
                                class="btn btn-dark btn-sm"
                                @click="toggleFilter('searchTerm', data.searchTerm, 'filterImages')"
                            >
                                <i class="bi bi-search"></i>
                            </button>
                        </div>
                        <p v-if="props.filters.searchTerm">
                            <i class="text-muted">
                                Click on the search button with an empty field to show all the images.
                            </i>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { reactive } from "vue"
    import { useCategoryStore } from "../../stores/useCategoryStore"

    const categoryStore = useCategoryStore()
    const extensions = ['jpg', 'jpeg', 'png', 'gif', 'webp']

    const data = reactive({
        chosenPrice: 0,
        searchTerm: ''
    })

    const props = defineProps({
        filters: {
            type: Object,
            required: true
        }
    })

    const emit = defineEmits(['filterImages'])

    // A single, generic function to handle any filter field
    const toggleFilter = (field, value, emitName) => {
        // Determine the key for the current filter value in props.filters
        const currentFilterValue = props.filters[field];
        
        // Determine the new value: 
        // If the current filter value matches the input value, set it to '' (clear/toggle off).
        // Otherwise, set it to the input value (set/toggle on).
        const newValue = currentFilterValue === value ? '' : value;

        // Emit the event with the field name and the new value
        emit(emitName, field, newValue);
    }
</script>

<style scoped>
</style>