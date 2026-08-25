import { Heading } from "@modules/common/components/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f5f2eb] py-8 small:py-12">
      <div className="content-container mx-auto w-full max-w-6xl">
        <section
          className="overflow-hidden rounded-[2rem] border border-[#ded9cf] bg-[#e8eee7] p-6 small:p-10"
          data-testid="order-complete-container"
        >
          <div className="flex flex-col gap-5 small:flex-row small:items-start">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#26352b] text-2xl text-white"
              aria-hidden="true"
            >
              &#10003;
            </div>

            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#58685b]">
                Order confirmed
              </p>

              <Heading
                level="h1"
                className="text-3xl font-medium tracking-[-0.035em] text-[#202320] small:text-5xl"
              >
                Thank you for your order.
              </Heading>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#616761]">
                Your order has been received and is now being prepared. We will
                keep you updated using the email address below.
              </p>
            </div>
          </div>

          <OrderDetails order={order} confirmation />
        </section>

        <div className="mt-6 grid items-start gap-6 large:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
          <section className="rounded-[2rem] border border-[#e2ddd4] bg-white p-5 small:p-8">
            <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#ebe7df] pb-5">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a817a]">
                  Purchase
                </p>

                <Heading
                  level="h2"
                  className="text-2xl font-medium tracking-[-0.025em] text-[#202320]"
                >
                  Order summary
                </Heading>
              </div>

              <span className="text-sm text-[#737973]">
                {order.items?.length ?? 0} items
              </span>
            </div>

            <Items order={order} />

            <div className="mt-7 border-t border-[#ebe7df] pt-6">
              <CartTotals totals={order} />
            </div>
          </section>

          <div className="flex flex-col gap-6">
            <ShippingDetails order={order} />
            <PaymentDetails order={order} />

            <section className="rounded-[2rem] border border-[#e2ddd4] bg-white p-6">
              <Help />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}