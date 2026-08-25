import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Omnixa | Modern Essentials",
  description:
    "A considered collection of modern essentials, designed for everyday living.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params

  const [region, collectionsResult] = await Promise.all([
    getRegion(countryCode),
    listCollections({
      fields: "id,handle,title",
    }),
  ])

  const { collections } = collectionsResult

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <div id="featured" className="bg-[#faf9f6] py-16 small:py-24">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}