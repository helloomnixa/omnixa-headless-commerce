import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
  confirmation?: boolean
}

const OrderDetails = ({
  order,
  showStatus,
  confirmation = false,
}: OrderDetailsProps) => {
  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")

    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  const labelClass = confirmation
    ? "mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#68766b]"
    : "mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#858b85]"

  const valueClass =
    "break-words text-sm font-medium leading-6 text-[#202320]"

  return (
    <div
      className={
        confirmation
          ? "mt-8 border-t border-[#cfd8ce] pt-6"
          : "rounded-[1.5rem] border border-[#e2ddd4] bg-white p-6"
      }
    >
      <div className="grid gap-6 small:grid-cols-2 large:grid-cols-3">
        <div className="small:col-span-2 large:col-span-1">
          <Text className={labelClass}>Confirmation sent to</Text>
          <Text className={valueClass} data-testid="order-email">
            {order.email}
          </Text>
        </div>

        <div>
          <Text className={labelClass}>Order number</Text>
          <Text
            className={`${valueClass} font-mono`}
            data-testid="order-id"
          >
            #{order.display_id}
          </Text>
        </div>

        <div>
          <Text className={labelClass}>Placed on</Text>
          <Text className={valueClass} data-testid="order-date">
            {new Date(order.created_at).toLocaleDateString("en", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </Text>
        </div>
      </div>

      {showStatus && (
        <div className="mt-6 grid gap-4 border-t border-[#ebe7df] pt-5 small:grid-cols-2">
          <div>
            <Text className={labelClass}>Order status</Text>
            <Text className={valueClass} data-testid="order-status">
              {formatStatus(order.fulfillment_status)}
            </Text>
          </div>

          <div>
            <Text className={labelClass}>Payment status</Text>
            <Text className={valueClass} data-testid="order-payment-status">
              {formatStatus(order.payment_status)}
            </Text>
          </div>
        </div>
      )}
    </div>
  )
}

export default OrderDetails