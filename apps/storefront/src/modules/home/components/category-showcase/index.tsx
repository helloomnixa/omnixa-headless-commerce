import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  {
    eyebrow: "Everyday denim",
    title: "Jeans",
    href: "/categories/jeans",
    image: "/images/products/black-tapered-jeans.jpg",
  },
  {
    eyebrow: "Refined essentials",
    title: "Shirts",
    href: "/categories/shirts",
    image: "/images/products/olive-overshirt.jpg",
  },
  {
    eyebrow: "Built for movement",
    title: "Shoes",
    href: "/categories/shoes",
    image: "/images/products/black-everyday-loafers.jpg",
  },
]

const edits = [
  {
    title: "New arrivals",
    description: "The latest additions to the Omnixa collection.",
    href: "/collections/new-arrivals",
  },
  {
    title: "Best sellers",
    description: "The pieces our customers return to most.",
    href: "/collections/best-sellers",
  },
  {
    title: "Sale",
    description: "Selected essentials at considered prices.",
    href: "/collections/sale",
  },
]

const CategoryShowcase = () => {
  return (
    <section className="bg-[#f4f1eb] px-4 py-16 small:px-8 small:py-24">
      <div className="content-container">
        <div className="mb-10 flex flex-col justify-between gap-5 small:flex-row small:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#746f66]">
              Explore the collection
            </p>
            <h2 className="max-w-2xl text-4xl font-light tracking-[-0.04em] text-[#171714] small:text-6xl">
              Designed for how you live.
            </h2>
          </div>

          <LocalizedClientLink
            href="/store"
            className="w-fit border-b border-[#171714] pb-1 text-sm uppercase tracking-[0.16em]"
          >
            Shop everything
          </LocalizedClientLink>
        </div>

        <div className="grid gap-4 small:grid-cols-3">
          {categories.map((category, index) => (
            <LocalizedClientLink
              key={category.title}
              href={category.href}
              className={`group relative min-h-[420px] overflow-hidden bg-[#ded9cf] ${
                index === 1 ? "small:translate-y-8" : ""
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url("${category.image}")` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="mb-2 text-xs uppercase tracking-[0.22em] text-white/70">
                  {category.eyebrow}
                </p>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-4xl font-light tracking-[-0.03em]">
                    {category.title}
                  </h3>
                  <span className="text-xl transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </LocalizedClientLink>
          ))}
        </div>

        <div className="mt-16 grid border-y border-[#cbc5ba] small:mt-24 small:grid-cols-3">
          {edits.map((edit) => (
            <LocalizedClientLink
              key={edit.title}
              href={edit.href}
              className="group border-b border-[#cbc5ba] px-2 py-8 last:border-b-0 small:border-b-0 small:border-r small:px-8 small:last:border-r-0"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {edit.title}
                </h3>
                <span className="transition group-hover:translate-x-1">→</span>
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#6e695f]">
                {edit.description}
              </p>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryShowcase