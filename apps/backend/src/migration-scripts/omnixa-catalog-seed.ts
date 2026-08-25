import { MedusaContainer } from "@medusajs/framework"
import {
  ContainerRegistrationKeys,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createCollectionsWorkflow,
  createProductCategoriesWorkflow,
  createProductOptionsWorkflow,
  createProductsWorkflow,
} from "@medusajs/medusa/core-flows"

type ProductDefinition = {
  title: string
  subtitle: string
  handle: string
  description: string
  category: string
  collection: string
  image: string
  price: number
  sku: string
  optionType: "apparel" | "shoe"
  color: string
}

const categoryDefinitions = [
  { name: "Jeans", handle: "jeans" },
  { name: "Shirts", handle: "shirts" },
  { name: "Shoes", handle: "shoes" },
]

const collectionDefinitions = [
  { title: "New Arrivals", handle: "new-arrivals" },
  { title: "Best Sellers", handle: "best-sellers" },
  { title: "Sale", handle: "sale" },
]

const productDefinitions: ProductDefinition[] = [
  {
    title: "Indigo Straight Jeans",
    subtitle: "Structured everyday denim",
    handle: "indigo-straight-jeans",
    description:
      "Straight-leg jeans cut from durable indigo denim with a clean, balanced silhouette.",
    category: "Jeans",
    collection: "New Arrivals",
    image: "/images/products/indigo-straight-jeans.jpg",
    price: 89,
    sku: "OMX-JN-IND",
    optionType: "apparel",
    color: "Indigo",
  },
  {
    title: "Washed Relaxed Jeans",
    subtitle: "Relaxed vintage wash",
    handle: "washed-relaxed-jeans",
    description:
      "Relaxed denim with a softly washed finish and an easy shape designed for daily wear.",
    category: "Jeans",
    collection: "Best Sellers",
    image: "/images/products/washed-relaxed-jeans.jpg",
    price: 84,
    sku: "OMX-JN-WSH",
    optionType: "apparel",
    color: "Washed Blue",
  },
  {
    title: "Black Tapered Jeans",
    subtitle: "Modern tapered denim",
    handle: "black-tapered-jeans",
    description:
      "Black denim with a refined tapered leg, subtle stretch and a clean minimal finish.",
    category: "Jeans",
    collection: "Sale",
    image: "/images/products/black-tapered-jeans.jpg",
    price: 69,
    sku: "OMX-JN-BLK",
    optionType: "apparel",
    color: "Black",
  },
  {
    title: "Ecru Wide-Leg Jeans",
    subtitle: "Soft neutral denim",
    handle: "ecru-wide-leg-jeans",
    description:
      "Wide-leg ecru jeans with a relaxed drape and a versatile natural-toned finish.",
    category: "Jeans",
    collection: "New Arrivals",
    image: "/images/products/ecru-wide-leg-jeans.jpg",
    price: 92,
    sku: "OMX-JN-ECR",
    optionType: "apparel",
    color: "Ecru",
  },
  {
    title: "White Oxford Shirt",
    subtitle: "Crisp cotton essential",
    handle: "white-oxford-shirt",
    description:
      "A crisp cotton Oxford shirt with a structured collar and an understated everyday fit.",
    category: "Shirts",
    collection: "Best Sellers",
    image: "/images/products/white-oxford-shirt.jpg",
    price: 65,
    sku: "OMX-SH-WHT",
    optionType: "apparel",
    color: "White",
  },
  {
    title: "Sky Poplin Shirt",
    subtitle: "Lightweight blue poplin",
    handle: "sky-poplin-shirt",
    description:
      "A lightweight poplin shirt in a calm sky blue, designed for effortless layering.",
    category: "Shirts",
    collection: "New Arrivals",
    image: "/images/products/sky-poplin-shirt.jpg",
    price: 62,
    sku: "OMX-SH-SKY",
    optionType: "apparel",
    color: "Sky Blue",
  },
  {
    title: "Olive Utility Overshirt",
    subtitle: "Considered utility layer",
    handle: "olive-utility-overshirt",
    description:
      "A practical olive overshirt with a structured shape, clean pockets and a soft finish.",
    category: "Shirts",
    collection: "Sale",
    image: "/images/products/olive-overshirt.jpg",
    price: 74,
    sku: "OMX-SH-OLV",
    optionType: "apparel",
    color: "Olive",
  },
  {
    title: "Sand Linen Shirt",
    subtitle: "Breathable linen blend",
    handle: "sand-linen-shirt",
    description:
      "A breathable linen-blend shirt in a warm sand tone with a relaxed premium feel.",
    category: "Shirts",
    collection: "New Arrivals",
    image: "/images/products/sand-linen-shirt.jpg",
    price: 78,
    sku: "OMX-SH-SND",
    optionType: "apparel",
    color: "Sand",
  },
  {
    title: "Ivory Court Sneakers",
    subtitle: "Minimal everyday sneakers",
    handle: "ivory-court-sneakers",
    description:
      "Clean ivory court sneakers with a low-profile shape and a comfortable cushioned sole.",
    category: "Shoes",
    collection: "Best Sellers",
    image: "/images/products/ivory-court-sneakers.jpg",
    price: 110,
    sku: "OMX-SN-IVR",
    optionType: "shoe",
    color: "Ivory",
  },
  {
    title: "Charcoal Runner",
    subtitle: "Lightweight city runner",
    handle: "charcoal-runner",
    description:
      "A lightweight charcoal runner balancing breathable comfort with a modern city profile.",
    category: "Shoes",
    collection: "New Arrivals",
    image: "/images/products/charcoal-runner.jpg",
    price: 125,
    sku: "OMX-SN-CHR",
    optionType: "shoe",
    color: "Charcoal",
  },
  {
    title: "Sand Suede Trainers",
    subtitle: "Soft suede trainers",
    handle: "sand-suede-trainers",
    description:
      "Sand-toned suede trainers with a soft texture, tonal details and a flexible sole.",
    category: "Shoes",
    collection: "Sale",
    image: "/images/products/sand-suede-trainers.jpg",
    price: 98,
    sku: "OMX-SN-SND",
    optionType: "shoe",
    color: "Sand",
  },
  {
    title: "Black Everyday Loafers",
    subtitle: "Refined daily footwear",
    handle: "black-everyday-loafers",
    description:
      "Minimal black loafers with a clean upper and a supportive sole for everyday wear.",
    category: "Shoes",
    collection: "Best Sellers",
    image: "/images/products/black-everyday-loafers.jpg",
    price: 118,
    sku: "OMX-SN-LFR",
    optionType: "shoe",
    color: "Black",
  },
]

export default async function omnixaCatalogSeed({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("Preparing Omnixa catalogue...")

  let { data: categories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name", "handle"],
  })

  const missingCategories = categoryDefinitions.filter(
    (definition) =>
      !categories.some(
        (category: { handle?: string }) =>
          category.handle === definition.handle
      )
  )

  if (missingCategories.length) {
    await createProductCategoriesWorkflow(container).run({
      input: {
        product_categories: missingCategories.map((category) => ({
          name: category.name,
          handle: category.handle,
          is_active: true,
        })),
      },
    })

    categories = (
      await query.graph({
        entity: "product_category",
        fields: ["id", "name", "handle"],
      })
    ).data
  }

  let { data: collections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "title", "handle"],
  })

  const missingCollections = collectionDefinitions.filter(
    (definition) =>
      !collections.some(
        (collection: { handle?: string }) =>
          collection.handle === definition.handle
      )
  )

  if (missingCollections.length) {
    await createCollectionsWorkflow(container).run({
      input: {
        collections: missingCollections,
      },
    })

    collections = (
      await query.graph({
        entity: "product_collection",
        fields: ["id", "title", "handle"],
      })
    ).data
  }

  let { data: productOptions } = await query.graph({
    entity: "product_option",
    fields: ["id", "title"],
  })

  if (
    !productOptions.some(
      (option: { title?: string }) => option.title === "Shoe Size"
    )
  ) {
    await createProductOptionsWorkflow(container).run({
      input: {
        product_options: [
          {
            title: "Shoe Size",
            values: ["40", "41", "42", "43", "44"],
          },
        ],
      },
    })

    productOptions = (
      await query.graph({
        entity: "product_option",
        fields: ["id", "title"],
      })
    ).data
  }

  const apparelSizeOption = productOptions.find(
    (option: { title?: string }) => option.title === "Size"
  )

  const shoeSizeOption = productOptions.find(
    (option: { title?: string }) => option.title === "Shoe Size"
  )

  if (!apparelSizeOption || !shoeSizeOption) {
    throw new Error("Required product size options were not found.")
  }

  const { data: salesChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id", "name"],
  })

  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id", "name"],
  })

  const salesChannel = salesChannels[0]
  const shippingProfile = shippingProfiles[0]

  if (!salesChannel || !shippingProfile) {
    throw new Error("Sales channel or shipping profile was not found.")
  }

  const { data: existingProducts } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  })

  const existingHandles = new Set(
    existingProducts.map(
      (product: { handle?: string }) => product.handle
    )
  )

  const missingProducts = productDefinitions.filter(
    (product) => !existingHandles.has(product.handle)
  )

  if (!missingProducts.length) {
    logger.info("All Omnixa catalogue products already exist.")
    return
  }

  const products = missingProducts.map((definition) => {
    const option =
      definition.optionType === "shoe"
        ? shoeSizeOption
        : apparelSizeOption

    const values =
      definition.optionType === "shoe"
        ? ["40", "41", "42", "43", "44"]
        : ["S", "M", "L", "XL"]

    const category = categories.find(
      (item: { name?: string }) => item.name === definition.category
    )

    const collection = collections.find(
      (item: { title?: string }) =>
        item.title === definition.collection
    )

    if (!category || !collection) {
      throw new Error(
        `Category or collection missing for ${definition.title}`
      )
    }

    return {
      title: definition.title,
      subtitle: definition.subtitle,
      handle: definition.handle,
      description: definition.description,
      status: ProductStatus.PUBLISHED,
      weight: definition.optionType === "shoe" ? 900 : 600,
      shipping_profile_id: shippingProfile.id,
      category_ids: [category.id],
      collection_id: collection.id,
      thumbnail: definition.image,
      images: [{ url: definition.image }],
      metadata: {
        omnixa_color: definition.color,
        omnixa_collection: definition.collection,
      },
      options: [{ id: option.id }],
      variants: values.map((value) => ({
        title: value,
        sku: `${definition.sku}-${value}`,
        manage_inventory: false,
        options: {
          [option.title]: value,
        },
        prices: [
          {
            amount: definition.price,
            currency_code: "eur",
          },
          {
            amount: definition.price + 10,
            currency_code: "usd",
          },
        ],
      })),
      sales_channels: [{ id: salesChannel.id }],
    }
  })

  await createProductsWorkflow(container).run({
    input: {
      products,
    },
  })

  logger.info(
    `Created ${products.length} Omnixa catalogue products successfully.`
  )
}