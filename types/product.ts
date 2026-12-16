export interface Product {
  id: string
  title?: string
  subtitle?: string
  gridDesc?: string
  description?: string
  price?: number | string
  originalPrice?: number | string
  discount?: number | string
  sale?: boolean
  new?: boolean
  soldOut?: boolean
  preOrder?: boolean
  colors?: string[]
  imgOne?: string
  imgTwo?: string
  createdAt?: number | string
  sold?: number
  brand?: string
  availability?: string
  categoryTitle?: string
  subCategoryTitle?: string
  [key: string]: unknown
}
