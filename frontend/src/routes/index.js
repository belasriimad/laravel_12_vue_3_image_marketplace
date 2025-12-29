import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/useAuthStore'
const Home = () => import('../pages/Home.vue')
const Upload = () => import('../pages/upload/Upload.vue')
const ImageDetails = () => import('../pages/images/ImageDetails.vue')
const Cart = () => import('../pages/cart/Cart.vue')
const Login = () => import('../pages/auth/Login.vue')
const Register = () => import('../pages/auth/Register.vue')
const Success = () => import('../pages/payments/Success.vue')
const Profile = () => import('../pages/user/Profile.vue')
const Wishlist = () => import('../pages/wishlist/Wishlist.vue')

function checkIfUserIsLoggedIn() {
    //define the store
    const { isLoggedIn } = useAuthStore()
    if(isLoggedIn) return ('/')
}

function checkIfUserIsNotLoggedIn() {
    //define the store
    const { isLoggedIn } = useAuthStore()
    if(!isLoggedIn) return ('/login')
}

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home,
        },
        {
            path: '/upload',
            name: 'upload',
            component: Upload,
            beforeEnter: [checkIfUserIsNotLoggedIn]
        },
        {
            path: '/pay/success',
            name: 'successPayment',
            component: Success,
            beforeEnter: [checkIfUserIsNotLoggedIn]
        },
        {
            path: '/profile',
            name: 'profile',
            component: Profile,
            beforeEnter: [checkIfUserIsNotLoggedIn]
        },
        {
            path: '/image/:slug',
            name: 'image',
            component: ImageDetails,
        },
        {
            path: '/cart',
            name: 'cart',
            component: Cart,
        },
        {
            path: '/wishlist',
            name: 'wishlist',
            component: Wishlist,
        },
        {
            path: '/login',
            name: 'login',
            component: Login,
            beforeEnter: [checkIfUserIsLoggedIn]
        },
        {
            path: '/register',
            name: 'register',
            component: Register,
            beforeEnter: [checkIfUserIsLoggedIn]
        },
    ],
    linkActiveClass: 'active'
})

export default router
