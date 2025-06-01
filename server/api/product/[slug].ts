// server/api/product/[slug].ts
import { products } from "~/server/data/products"

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, "slug")

  const product = products.find((p) => p.slug === slug)

  return product
})
