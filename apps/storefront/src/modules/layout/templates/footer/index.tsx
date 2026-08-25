import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "id,handle,title",
  })
  const productCategories = await listCategories()

  return (
    <footer className="w-full border-t border-[#303431] bg-[#171a19] text-[#f5f1e8]">
      <div className="content-container">
        <div className="grid gap-14 py-20 small:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] small:py-28">
          <div className="max-w-md">
            <LocalizedClientLink
              href="/"
              className="text-2xl font-semibold uppercase tracking-[0.32em] text-white"
            >
              Omnixa
            </LocalizedClientLink>

            <p className="mt-7 max-w-sm text-sm leading-7 text-[#aeb3af]">
              Thoughtful essentials for modern living. Selected for quality,
              designed for simplicity, and made to remain relevant.
            </p>

            <div className="mt-9 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#424743] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#c8cdc9]">
                Secure checkout
              </span>
              <span className="rounded-full border border-[#424743] px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-[#c8cdc9]">
                Easy returns
              </span>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Categories
            </p>
            <ul className="space-y-3 text-sm text-[#aeb3af]">
              {productCategories
                ?.filter((category) => !category.parent_category)
                .slice(0, 6)
                .map((category) => (
                  <li key={category.id}>
                    <LocalizedClientLink
                      href={`/categories/${category.handle}`}
                      className="transition-colors hover:text-white"
                    >
                      {category.name}
                    </LocalizedClientLink>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Collections
            </p>
            <ul className="space-y-3 text-sm text-[#aeb3af]">
              {collections?.slice(0, 6).map((collection) => (
                <li key={collection.id}>
                  <LocalizedClientLink
                    href={`/collections/${collection.handle}`}
                    className="transition-colors hover:text-white"
                  >
                    {collection.title}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <LocalizedClientLink
              href="/customer-service"
              className="mb-5 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#c8ff65]"
            >
              Customer service
            </LocalizedClientLink>
            <ul className="space-y-3 text-sm text-[#aeb3af]">
              <li>
                <LocalizedClientLink
                  href="/store"
                  className="transition-colors hover:text-white"
                >
                  Shop all
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/account"
                  className="transition-colors hover:text-white"
                >
                  My account
                </LocalizedClientLink>
              </li>
              <li>
                <LocalizedClientLink
                  href="/cart"
                  className="transition-colors hover:text-white"
                >
                  Shopping bag
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#303431] py-7 text-xs text-[#858b86] small:flex-row small:items-center small:justify-between">
          <p>
            © {new Date().getFullYear()} Omnixa. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.16em]">
            Independent headless commerce experience
          </p>
        </div>
      </div>
    </footer>
  )
}