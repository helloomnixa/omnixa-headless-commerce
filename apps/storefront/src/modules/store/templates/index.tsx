import { Suspense } from "react"

import { OptionValueIds } from "@lib/util/product-option-filters"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="border-b border-[#ded9cf] bg-[#f3efe7]">
        <div className="content-container py-16 small:py-24">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#806b50]">
            The complete collection
          </p>

          <h1
            className="max-w-3xl text-5xl font-medium tracking-[-0.05em] text-[#202320] small:text-6xl"
            data-testid="store-page-title"
          >
            Designed for the way you live.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[#747873]">
            Explore every Omnixa piece, selected to bring lasting quality,
            quiet character, and considered function into everyday life.
          </p>
        </div>
      </section>

      <div
        className="content-container grid gap-10 py-12 small:grid-cols-[220px_minmax(0,1fr)] small:py-20"
        data-testid="category-container"
      >
        <aside className="border-b border-[#ded9cf] pb-8 small:sticky small:top-24 small:self-start small:border-b-0 small:border-r small:pb-0 small:pr-8">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-[#202320]">
            Sort products
          </p>
          <RefinementList sortBy={sort} hideOptionsPicker />
        </aside>

        <section className="min-w-0">
          <div className="mb-9 flex items-end justify-between border-b border-[#ded9cf] pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8a8e89]">
                Omnixa catalogue
              </p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-[#202320]">
                All products
              </h2>
            </div>

            <span className="hidden text-xs text-[#8a8e89] small:block">
              Curated essentials
            </span>
          </div>

          <Suspense fallback={<SkeletonProductGrid />}>
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
              countryCode={countryCode}
              optionValueIds={optionValueIds}
            />
          </Suspense>
        </section>
      </div>
    </main>
  )
}

export default StoreTemplate