import React, { Suspense } from "react"
import { HttpTypes } from "@medusajs/types"
import { notFound } from "next/navigation"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <div
        className="content-container grid gap-10 py-10 small:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)] small:gap-16 small:py-20"
        data-testid="product-container"
      >
        <section className="min-w-0">
          <ImageGallery images={images} />
        </section>

        <aside className="flex min-w-0 flex-col gap-8 small:sticky small:top-24 small:self-start">
          <ProductInfo product={product} />

          <div className="rounded-[1.75rem] border border-[#ded9cf] bg-white p-6 shadow-[0_18px_50px_rgba(62,49,33,0.06)] small:p-8">
            <Suspense
              fallback={
                <ProductActions
                  disabled={true}
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#e5e1d9] pt-6 text-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#806b50]">
                  Dispatch
                </p>
                <p className="mt-2 text-xs text-[#747873]">Within 48h</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#806b50]">
                  Returns
                </p>
                <p className="mt-2 text-xs text-[#747873]">30 days</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#806b50]">
                  Checkout
                </p>
                <p className="mt-2 text-xs text-[#747873]">Protected</p>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[#ded9cf] bg-[#f3efe7] px-6 small:px-8">
            <ProductTabs product={product} />
          </div>
        </aside>
      </div>

      <section
        className="content-container border-t border-[#ded9cf] py-16 small:py-28"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </section>
    </main>
  )
}

export default ProductTemplate