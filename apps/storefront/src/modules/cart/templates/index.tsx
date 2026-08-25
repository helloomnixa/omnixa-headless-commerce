import { HttpTypes } from "@medusajs/types"

import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"

import ItemsTemplate from "./items"
import Summary from "./summary"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="border-b border-[#ded9cf] bg-[#f3efe7]">
        <div className="content-container py-14 small:py-20">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#806b50]">
            Your selection
          </p>
          <h1 className="text-5xl font-medium tracking-[-0.05em] text-[#202320] small:text-6xl">
            Shopping bag
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#747873]">
            Review your pieces, adjust quantities, and continue securely when
            everything feels right.
          </p>
        </div>
      </section>

      <div
        className="content-container py-10 small:py-16"
        data-testid="cart-container"
      >
        {cart?.items?.length ? (
          <div className="grid grid-cols-1 gap-8 small:grid-cols-[minmax(0,1fr)_380px] small:gap-12">
            <section className="min-w-0 rounded-[2rem] border border-[#ded9cf] bg-white p-5 small:p-8">
              {!customer && (
                <div className="mb-7">
                  <div className="rounded-2xl bg-[#f3efe7] p-5">
                    <SignInPrompt />
                  </div>
                  <div className="mt-7">
                    <Divider />
                  </div>
                </div>
              )}

              <ItemsTemplate cart={cart} />
            </section>

            <aside className="relative">
              <div className="sticky top-24">
                {cart.region && <Summary cart={cart} />}
              </div>
            </aside>
          </div>
        ) : (
          <EmptyCartMessage />
        )}
      </div>
    </main>
  )
}

export default CartTemplate