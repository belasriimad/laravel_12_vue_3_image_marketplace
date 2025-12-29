<template>
    <div class="my-4">
        <loading 
            v-model:active="data.spinner.isLoading"
            :is-full-page="data.spinner.fullPage"
            :opacity="1"
        />
        <div class="row">
            <div class="col-md-12">
                <FilterImages 
                    :filters="data.filters"
                    @filterImages="handleFilterChange"
                />
            </div>
        </div>
        <div v-if="data.images.length > 0">
            <div class="my-3" v-if="data.filters.searchTerm"> 
                <i class="me-1">
                    Showing results for:
                </i>
                <span class="text-danger">
                    {{ data.filters.searchTerm }}
                </span>
            </div>
            <div class="masonry-grid">
                <ImageListItem 
                    v-for="image in data.images"
                    :key="image.id"
                    :image="image" 
                />
            </div>
            <div class="d-flex justify-content-center mt-5 mb-2">
                <ul class="pagination">
                    <li 
                        class="page-item"
                        v-for="(link, index) in data.paginationLinks"
                        :key="index"
                    >
                        <button
                            class="page-link"
                            @click="fetchNextPrevPage(link.url)"
                            :class="link.active ? 'active' : ''"
                            :disabled="!link.url"
                        >
                            <span v-if="link.label && link.label.includes('Next')">
                                Next <i class="bi bi-arrow-right"></i> 
                            </span>
                            <span v-else-if="link.label && link.label.includes('Previous')">
                                <i class="bi bi-arrow-left"></i> Previous 
                            </span>
                            <span v-else>
                                {{ link.label }}
                            </span>
                        </button>
                    </li>
                </ul>
            </div>
        </div>
        <div class="row" v-else-if="data.error">
            <div class="col-md-8 mx-auto">
                <div class="alert alert-danger">
                    {{ data.error }}
                </div>
            </div>
        </div>
        <div class="row" v-else>
            <div class="col-md-8 mx-auto">
                <div class="alert alert-info">
                    No images found!
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed, onMounted, reactive, watch } from 'vue'
    import axios from 'axios'
    import ImageListItem from './ImageListItem.vue'
    import FilterImages from './FilterImages.vue'
    import Loading from 'vue-loading-overlay'

    const data = reactive({
        images: [],
        error: '',
        page: 1,
        paginationLinks: [],
        filters: {
            category_id: '',
            extension: '',
            price: 0,
            searchTerm: ''
        },
        spinner: {
            isLoading: false,
            fullpage: true
        }
    })

    const handleFilterChange = (name, value) => {
        data.page = 1
        data.filters = {
            ...data.filters,
            [name]: value
        }
    }

    const fetchNextPrevPage = (link) => {
        const url = new URL(link)
        data.page = url.searchParams.get('page')
    }

    const isFilterActive = () => {
        return (
            data.filters.category_id !== '' ||
            data.filters.extension !== '' ||
            data.filters.price > 0 || 
            data.filters.searchTerm.trim() !== ''
        )
    }

    const getImages = async () => {
        data.images = []
        data.error = ''
        data.spinner.isLoading = true
        try {
            if(isFilterActive()) {
                const response = await axios.post(`http://127.0.0.1:8000/api/filter/images?page=${data.page}`, data.filters)
                data.images = response.data.data
                data.paginationLinks = response.data.meta.links
            }else {
                const response = await axios.get(`http://127.0.0.1:8000/api/images?page=${data.page}`)
                data.images = response.data.data
                data.paginationLinks = response.data.meta.links
            }
        } catch (error) {
            data.error = 'Error while fetching the images refresh the page again.'
            console.log(error)
        }finally {
            data.spinner.isLoading = false
        }
    }

    onMounted(() => getImages())

    watch(
        () => [
            data.filters.category_id,
            data.filters.extension,
            data.filters.price,
            data.filters.searchTerm,
            data.page,
        ],
        () => {
            getImages()
        },
        {immediate: true}
    )
</script>

<style scoped>
/* Masonry layout */
.masonry-grid {
  column-count: 1;
  column-gap: 1rem;
}

@media (min-width: 576px) {
  .masonry-grid {
    column-count: 2;
  }
}

@media (min-width: 768px) {
  .masonry-grid {
    column-count: 3;
  }
}

@media (min-width: 992px) {
  .masonry-grid {
    column-count: 4;
  }
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 1rem;
}

/* Hover overlay */
.card-img-overlay.overlay {
  background: rgba(0, 0, 0, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  bottom: 0;
}

.card:hover .card-img-overlay.overlay {
  opacity: 1;
}

/* Text & buttons on overlay */
.card-img-overlay h6,
.card-img-overlay span,
.card-img-overlay a {
  color: #000;
}
</style>