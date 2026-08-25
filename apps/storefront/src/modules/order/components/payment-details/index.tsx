import { Container, Heading, Text } from "@modules/common/components/ui"

import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = ({ order }: PaymentDetailsProps) => {
  const payment = order.payment_collections?.[0].payments?.[0]
  const paymentInfo = payment
    ? paymentInfoMap[payment.provider_id]
    : undefined

  return (
    <section className="rounded-[2rem] border border-[#e2ddd4] bg-white p-6">
      <div className="mb-6 flex items-center justify-between border-b border-[#ebe7df] pb-4">
        <Heading
          level="h2"
          className="text-xl font-medium tracking-[-0.02em] text-[#202320]"
        >
          Payment
        </Heading>

        {payment && (
          <span className="rounded-full bg-[#eef2ed] px-3 py-1 text-xs font-medium text-[#58685b]">
            Paid
          </span>
        )}
      </div>

      {payment ? (
        <div className="grid gap-6">
          <div>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#858b85]">
              Payment method
            </Text>

            <div className="flex items-center gap-3">
              {paymentInfo?.icon && (
                <Container className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#e2ddd4] bg-[#faf9f6] p-2 shadow-none">
                  {paymentInfo.icon}
                </Container>
              )}

              <Text
                className="text-sm font-medium text-[#202320]"
                data-testid="payment-method"
              >
                {paymentInfo?.title || "Payment"}
              </Text>
            </div>
          </div>

          <div>
            <Text className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#858b85]">
              Payment details
            </Text>

            <Text
              className="text-sm leading-6 text-[#555b55]"
              data-testid="payment-amount"
            >
              {isStripeLike(payment.provider_id) && payment.data?.card_last4
                ? `**** **** **** ${payment.data.card_last4}`
                : `${convertToLocale({
                    amount: payment.amount,
                    currency_code: order.currency_code,
                  })} paid on ${new Date(
                    payment.created_at ?? ""
                  ).toLocaleDateString("en", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}`}
            </Text>
          </div>
        </div>
      ) : (
        <Text className="text-sm text-[#737973]">
          Payment information is being processed.
        </Text>
      )}
    </section>
  )
}

export default PaymentDetails