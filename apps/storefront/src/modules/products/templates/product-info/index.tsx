import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info">
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#b49a78]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#806b50]">
            Omnixa selection
          </span>
        </div>

        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="mt-6 w-fit text-xs uppercase tracking-[0.16em] text-[#858982] transition-colors hover:text-[#202320]"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}

        <h1
          className="mt-3 text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[#202320] small:text-5xl"
          data-testid="product-title"
        >
          {product.title}
        </h1>

        <p
          className="mt-6 whitespace-pre-line text-sm leading-7 text-[#6f736e]"
          data-testid="product-description"
        >
          {product.description ||
            "A considered essential selected for its quality, function, and lasting character."}
        </p>
      </div>
    </div>
  )
}

export default ProductInfo