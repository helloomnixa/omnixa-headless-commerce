import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <section className="content-container py-14 small:py-24">
      <div className="mb-10 flex flex-col gap-5 border-b border-[#ded9cf] pb-8 small:flex-row small:items-end small:justify-between">
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#806b50]">
            The Omnixa edit
          </p>
          <h2 className="text-3xl font-medium tracking-[-0.035em] text-[#202320] small:text-4xl">
            {collection.title}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#777b76]">
            A focused selection of pieces chosen for form, function, and
            everyday relevance.
          </p>
        </div>

        <LocalizedClientLink
          href={`/collections/${collection.handle}`}
          className="inline-flex w-fit items-center border-b border-[#806b50] pb-1 text-sm font-medium text-[#806b50] transition-colors hover:border-[#202320] hover:text-[#202320]"
        >
          View the collection
        </LocalizedClientLink>
      </div>

      <ul className="grid grid-cols-2 gap-x-5 gap-y-14 small:grid-cols-3 small:gap-x-7 small:gap-y-20">
        {pricedProducts.map((product) => (
          <li key={product.id}>
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </section>
  )
}