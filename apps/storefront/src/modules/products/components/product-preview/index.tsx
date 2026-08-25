import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
    >
      <article data-testid="product-wrapper">
        <div className="relative">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="full"
            isFeatured={isFeatured}
          />

          <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#5d5142] backdrop-blur-sm">
            Omnixa edit
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h3
              className="text-base font-medium tracking-[-0.01em] text-[#242724] transition-colors group-hover:text-[#806b50]"
              data-testid="product-title"
            >
              {product.title}
            </h3>

            <p className="mt-1 text-xs text-[#858982]">
              {product.subtitle || "Considered everyday essential"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-x-2 text-sm font-medium">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </article>
    </LocalizedClientLink>
  )
}