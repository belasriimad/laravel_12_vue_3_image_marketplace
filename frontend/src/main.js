import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './style.css'
import "vue-toastification/dist/index.css"
import 'vue-loading-overlay/dist/css/index.css'
import App from './App.vue'
import Toast from "vue-toastification"
import router from './routes'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)

createApp(App)
    .use(Toast)
    .use(router)
    .use(pinia)
    .mount('#app')
