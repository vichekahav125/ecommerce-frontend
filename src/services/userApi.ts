import { api } from './api'

export const userLogin = async (payload: any) => api.post('/user/login', payload)
export const userRegister = async (payload: any) => api.post('/user/register', payload)
export const userProfile = async () => (await api.get('/user/profile')).data.data
export const userProfileUpdate = async (payload: any) => (await api.put('/user/profile', payload)).data.data
export const userChangePassword = async (payload: any) => api.put('/user/profile/password', payload)
export const userWishlist = async () => (await api.get('/user/wishlist')).data.data
export const userWishlistAdd = async (payload: any) => (await api.post('/user/wishlist', payload)).data.data
export const userWishlistRemove = async (productId: number) => api.delete(`/user/wishlist/${productId}`)
export const userOrders = async () => (await api.get('/user/orders')).data.data
export const userOrderDetail = async (id: number) => (await api.get(`/user/orders/${id}`)).data.data
export const userCheckout = async (payload: any) => (await api.post('/user/checkout', payload)).data.data
export const userSubmitReview = async (productId: number, payload: any) => (await api.post(`/user/products/${productId}/reviews`, payload)).data.data
export const userLogout = async () => api.post('/user/logout')

export const userCart = async () => (await api.get('/user/cart')).data.data
export const userCartAdd = async (payload: any) => (await api.post('/user/cart', payload)).data.data
export const userCartSetQty = async (productId: number, qty: number) => (await api.put(`/user/cart/${productId}`, { quantity: qty })).data.data
export const userCartRemove = async (productId: number) => api.delete(`/user/cart/${productId}`)

export const publicProducts = async (params?: any) => (await api.get('/products', { params })).data.data
export const publicProduct = async (id: number) => (await api.get(`/products/${id}`)).data.data
export const publicCategories = async () => (await api.get('/categories')).data.data
export const publicReviews = async (productId: number) => (await api.get(`/products/${productId}/reviews`)).data.data
