import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@modules/common/components/ui"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const labelClass =
    "mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#858b85]"
  const valueClass = "text-sm leading-6 text-[#555b55]"

  return (
    <section className="rounded-[2rem] border border-[#e2ddd4] bg-white p-6">
      <div className="mb-6 flex items-center justify-between border-b border-[#ebe7df] pb-4">
        <Heading
          level="h2"
          className="text-xl font-medium tracking-[-0.02em] text-[#202320]"
        >
          Delivery
        </Heading>

        <span className="rounded-full bg-[#eef2ed] px-3 py-1 text-xs font-medium text-[#58685b]">
          Confirmed
        </span>
      </div>

      <div className="grid gap-6 small:grid-cols-2">
        <div data-testid="shipping-address-summary">
          <Text className={labelClass}>Shipping address</Text>
          <div className={valueClass}>
            <Text>
              {order.shipping_address?.first_name}{" "}
              {order.shipping_address?.last_name}
            </Text>
            <Text>
              {order.shipping_address?.address_1}{" "}
              {order.shipping_address?.address_2}
            </Text>
            <Text>
              {order.shipping_address?.postal_code}{" "}
              {order.shipping_address?.city}
            </Text>
            <Text>
              {order.shipping_address?.country_code?.toUpperCase()}
            </Text>
          </div>
        </div>

        <div data-testid="shipping-contact-summary">
          <Text className={labelClass}>Contact</Text>
          <div className={valueClass}>
            <Text>{order.shipping_address?.phone || "Not provided"}</Text>
            <Text className="break-all">{order.email}</Text>
          </div>
        </div>

        <div className="small:col-span-2" data-testid="shipping-method-summary">
          <Text className={labelClass}>Delivery method</Text>
          <Text className={valueClass}>
            {(order.shipping_methods?.[0] as { name?: string })?.name ||
              "Standard delivery"}{" "}
            ·{" "}
            {convertToLocale({
              amount: order.shipping_methods?.[0]?.total ?? 0,
              currency_code: order.currency_code,
            })}
          </Text>
        </div>
      </div>
    </section>
  )
}

export default ShippingDetails