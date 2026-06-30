export type Toast = {
  id: number
  message: string
  kind?: 'success' | 'error'
}

export type Category = {
  id: number
  name: string
  slug?: string
  description?: string | null
  status?: boolean
  created_at?: string
}

export type Product = {
  id: number
  name: string
  description?: string | null
  price: number | string
  image?: string | null
  category_id?: number | null
  category?: {
    id: number
    name: string
  } | null
  images?: { id: number; image: string }[]
  reviews?: Review[]
}

export type Review = {
  id: number
  rating: number
  comment?: string | null
  product_id: number
}

export type Paginated<T> = {
  data: T[]
  current_page?: number
  last_page?: number
}
