import { api } from './api'
import type { Category, Paginated, Product, Review } from '../types.d'

function safe(data: unknown) {
  if (data && typeof data === 'object' && 'data' in (data as any)) {
    const next = (data as any).data
    if (next) return next
  }
  return data
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await api.get('/categories')
  return (safe(res.data) as Category[]) ?? []
}

export async function fetchProducts({
  keyword,
  categoryId,
  page = 1,
  perPage = 12,
}: {
  keyword?: string
  categoryId?: number | null
  page?: number
  perPage?: number
}): Promise<Paginated<Product>> {
  const params: any = { page, per_page: perPage }
  if (keyword) params.keyword = keyword
  if (categoryId) params.category_id = categoryId
  const res = await api.get('/products', { params })
  const next = safe(res.data)
  if (next && typeof next === 'object' && Array.isArray((next as any).data)) return next as Paginated<Product>
  if (Array.isArray(next)) return { data: next as Product[], current_page: 1, last_page: 1 }
  return { data: [], current_page: 1, last_page: 1 }
}

export async function fetchProductDetails(id: number): Promise<Product> {
  const res = await api.get(`/products/${id}`)
  const next = safe(res.data)
  return (next as Product) ?? ({ id, name: '', price: 0 } as Product)
}

export async function searchProducts({
  keyword,
  page = 1,
  perPage = 12,
}: {
  keyword: string
  page?: number
  perPage?: number
}): Promise<Paginated<Product>> {
  const res = await api.get('/products/search', { params: { keyword, page, per_page: perPage } })
  const next = safe(res.data)
  if (next && typeof next === 'object' && Array.isArray((next as any).data)) return next as Paginated<Product>
  if (Array.isArray(next)) return { data: next as Product[], current_page: 1, last_page: 1 }
  return { data: [], current_page: 1, last_page: 1 }
}

export async function fetchProductReviews(id: number): Promise<Review[]> {
  const res = await api.get(`/products/${id}/reviews`)
  const next = safe(res.data)
  return Array.isArray(next) ? (next as Review[]) : []
}
