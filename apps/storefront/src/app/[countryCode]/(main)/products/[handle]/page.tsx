import { Metadata } from "next"
import { notFound } from "next/navigation"
import { listProducts } from "@lib/data/products"
import { getRegion, listRegions } from "@lib/data/regions"
import ProductTemplate from "@modules/products/templates"
import { HttpTypes } from "@medusajs/types"

type Props = {
  params: Promise<{ countryCode: string; handle: string }>
  searchParams: Promise<{ v_id?: string; color?: string }>
}

export async function generateStaticParams() {
  try {
    const countryCodes = await listRegions().then((regions) =>
      regions?.map((region) =>
        region.countries?.map((country) => country.iso_2)
      ).flat()
    )

    if (!countryCodes) {
      return []
    }

    const promises = countryCodes.map(async (country) => {
      const { response } = await listProducts({
        countryCode: country,
        queryParams: { limit: 100, fields: "handle" },
      })

      return {
        country,
        products: response.products,
      }
    })

    const countryProducts = await Promise.all(promises)

    return countryProducts
      .flatMap((countryData) =>
        countryData.products.map((product) => ({
          countryCode: countryData.country,
          handle: product.handle,
        }))
      )
      .filter((param) => param.handle)
  } catch (error) {
    console.error(
      `Failed to generate static paths for product pages: ${
        error instanceof Error ? error.message : "Unknown error"
      }.`
    )

    return []
  }
}

function getImagesForVariant(
  product: HttpTypes.StoreProduct,
  selectedVariantId?: string,
  selectedColorQuery?: string
) {
  const productImages = product.images ?? []

  const normalizedColor = selectedColorQuery
    ?.trim()
    .toLowerCase()
    .replace(/\s+/g, "-")

  if (normalizedColor) {
    const selectedColorImages = productImages.filter((image) =>
      image.url?.toLowerCase().includes(normalizedColor)
    )

    if (selectedColorImages.length > 0) {
      return selectedColorImages
    }
  }

  if (!selectedVariantId || !product.variants?.length) {
    return productImages
  }

  const variant = product.variants.find(
    (productVariant) => productVariant.id === selectedVariantId
  )

  if (!variant) {
    return productImages
  }

  const associatedImageIds = new Set(
    (variant.images ?? []).map((image) => image.id)
  )

  const associatedImages = productImages.filter((image) =>
    associatedImageIds.has(image.id)
  )

  if (
    associatedImages.length > 0 &&
    associatedImages.length < productImages.length
  ) {
    return associatedImages
  }

  const colorOption = product.options?.find(
    (option) => option.title?.trim().toLowerCase() === "color"
  )

  const selectedColor = variant.options
    ?.find((option) => option.option_id === colorOption?.id)
    ?.value?.trim()
    .toLowerCase()

  if (selectedColor) {
    const normalizedColor = selectedColor.replace(/\s+/g, "-")

    const matchingColorImages = productImages.filter((image) => {
      const imageUrl = image.url?.toLowerCase() ?? ""

      return (
        imageUrl.includes(selectedColor) ||
        imageUrl.includes(normalizedColor)
      )
    })

    if (matchingColorImages.length > 0) {
      return matchingColorImages
    }
  }

  return associatedImages.length > 0
    ? associatedImages
    : productImages
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params
  const region = await getRegion(params.countryCode)

  if (!region) {
    notFound()
  }

  const product = await listProducts({
    countryCode: params.countryCode,
    queryParams: { handle: params.handle },
  }).then(({ response }) => response.products[0])

  if (!product) {
    notFound()
  }

  return {
    title: `${product.title} | Omnixa`,
    description: product.subtitle || product.title,
    openGraph: {
      title: `${product.title} | Omnixa`,
      description: product.subtitle || product.title,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  }
}

export default async function ProductPage(props: Props) {
  const params = await props.params
  const searchParams = await props.searchParams

  const [region, pricedProduct] = await Promise.all([
    getRegion(params.countryCode),
    listProducts({
      countryCode: params.countryCode,
      queryParams: { handle: params.handle },
    }).then(({ response }) => response.products[0]),
  ])

  if (!region || !pricedProduct) {
    notFound()
  }

  const images = getImagesForVariant(
    pricedProduct,
    searchParams.v_id,
    searchParams.color
  )

  return (
    <ProductTemplate
      product={pricedProduct}
      region={region}
      countryCode={params.countryCode}
      images={images}
    />
  )
}