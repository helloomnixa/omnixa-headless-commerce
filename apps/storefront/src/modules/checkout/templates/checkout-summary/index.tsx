import { HttpTypes } from "@medusajs/types"

import CartTotals from "@modules/common/components/cart-totals"
import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <aside className="small:sticky small:top-24 small:self-start">
      <div className="rounded-[2rem] border border-[#ded9cf] bg-[#f3efe7] p-6 shadow-[0_20px_60px_rgba(62,49,33,0.08)] small:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#806b50]">
          Your selection
        </p>

        <h2 className="mt-3 text-3xl font-medium tracking-[-0.035em] text-[#202320]">
          Order summary
        </h2>

        <div className="my-7 h-px bg-[#d8d1c5]" />

        <CartTotals totals={cart} />

        <div className="my-7 h-px bg-[#d8d1c5]" />

        <ItemsPreviewTemplate cart={cart} />

        <div className="mt-7 border-t border-[#d8d1c5] pt-7">
          <DiscountCode cart={cart} />
        </div>

        <p className="mt-7 text-center text-[10px] uppercase tracking-[0.15em] text-[#858982]">
          Taxes and delivery calculated before payment
        </p>
      </div>
    </aside>
  )
}

export default CheckoutSummary