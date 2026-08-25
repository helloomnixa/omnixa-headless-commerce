import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Secure Checkout | Omnixa",
  description: "Complete your Omnixa order through our protected checkout.",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <main>
      <section className="border-b border-[#ded9cf] bg-[#f3efe7]">
        <div className="content-container py-12 small:py-16">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#806b50]">
            Final details
          </p>
          <h1 className="text-4xl font-medium tracking-[-0.045em] text-[#202320] small:text-5xl">
            Checkout
          </h1>
          <p className="mt-4 text-sm text-[#747873]">
            Complete your delivery and payment details securely.
          </p>
        </div>
      </section>

      <div className="content-container grid grid-cols-1 gap-8 py-10 small:grid-cols-[minmax(0,1fr)_400px] small:gap-12 small:py-16">
        <PaymentWrapper cart={cart}>
          <CheckoutForm cart={cart} customer={customer} />
        </PaymentWrapper>

        <CheckoutSummary cart={cart} />
      </div>
    </main>
  )
}