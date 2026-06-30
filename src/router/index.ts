import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { userGuard } from './guards/userGuard'
import { adminGuard } from './guards/adminGuard'
import AdminLayout from '../views/admin/AdminLayout.vue'
import AdminCategoriesView from '../views/admin/AdminCategories.vue'
import AdminCustomersView from '../views/admin/AdminCustomers.vue'

import HomeView from '../views/storefront/HomeView.vue'
import ShopView from '../views/storefront/ShopView.vue'
import ProductDetailsView from '../views/storefront/ProductDetailsView.vue'
import CartView from '../views/storefront/CartView.vue'
import CheckoutView from '../views/storefront/CheckoutView.vue'
import OrdersView from '../views/storefront/OrdersView.vue'
import OrderDetailView from '../views/storefront/OrderDetailView.vue'
import WishlistView from '../views/storefront/WishlistView.vue'
import ProfileView from '../views/storefront/ProfileView.vue'
import LoginView from '../views/storefront/LoginView.vue'
import RegisterView from '../views/storefront/RegisterView.vue'
import NotificationsView from '../views/storefront/NotificationsView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/StorefrontLayout.vue'),
      children: [
        { path: '', name: 'home', component: HomeView },
        { path: 'shop', name: 'shop', component: ShopView },
        { path: 'products/:id', name: 'product-details', component: ProductDetailsView },
        { path: 'cart', name: 'cart', component: CartView },
        { path: 'checkout', name: 'checkout', component: CheckoutView, beforeEnter: userGuard },
        { path: 'orders', name: 'orders', component: OrdersView, beforeEnter: userGuard },
        { path: 'orders/:id', name: 'order-detail', component: OrderDetailView, beforeEnter: userGuard },
        { path: 'wishlist', name: 'wishlist', component: WishlistView, beforeEnter: userGuard },
        { path: 'profile', name: 'profile', component: ProfileView, beforeEnter: userGuard },
        { path: 'notifications', name: 'notifications', component: NotificationsView, beforeEnter: userGuard }
      ]
    },
    {
      path: '/admin',
      component: AdminLayout,
      beforeEnter: adminGuard,
      children: [
        { path: 'categories', name: 'admin-categories', component: AdminCategoriesView },
        { path: 'products', name: 'admin-products', component: () => import('../views/admin/AdminProducts.vue') },
        { path: 'orders', name: 'admin-orders', component: () => import('../views/admin/AdminOrders.vue') },
        { path: 'customers', name: 'admin-customers', component: AdminCustomersView }

      ]
    },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/register', name: 'register', component: RegisterView }
  ]
})
export default router
