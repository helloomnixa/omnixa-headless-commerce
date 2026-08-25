"use client"

import { Button } from "@modules/common/components/ui"
import { HttpTypes } from "@medusajs/types"

import CartTotals from "@modules/common/components/cart-totals"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart.shipping_address?.address_1 || !cart.email) {
    return "address"
  }

  if (cart.shipping_methods?.length === 0) {
    return "delivery"
  }

  return "payment"
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="rounded-[2rem] border border-[#ded9cf] bg-[#f3efe7] p-6 shadow-[0_20px_60px_rgba(62,49,33,0.08)] small:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#806b50]">
        Order overview
      </p>

      <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#202320]">
        Summary
      </h2>

      <div className="mt-7">
        <DiscountCode cart={cart} />
      </div>

      <div className="my-7 h-px bg-[#d8d1c5]" />

      <CartTotals totals={cart} />

      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
        className="mt-8 block"
      >
        <Button className="!h-14 w-full !rounded-full !bg-[#171a19] text-sm font-medium !text-white hover:!bg-[#343834]">
          Continue to checkout
        </Button>
      </LocalizedClientLink>

      <p className="mt-5 text-center text-[10px] uppercase tracking-[0.16em] text-[#858982]">
        Secure and protected checkout
      </p>
    </div>
  )
}

export default Summary