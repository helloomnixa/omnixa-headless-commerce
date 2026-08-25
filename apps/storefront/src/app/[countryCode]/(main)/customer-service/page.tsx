import { Metadata } from "next"

import SupportForm from "@modules/support/components/support-form"

export const metadata: Metadata = {
  title: "Customer Service | Omnixa",
  description:
    "Contact Omnixa about products, orders, complaints, exchanges and returns.",
}

export default function CustomerServicePage() {
  return (
    <main className="bg-[#f4f1eb] px-4 py-14 small:px-8 small:py-24">
      <div className="content-container grid gap-12 large:grid-cols-[0.75fr_1.25fr]">
        <section>
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-[#746f66]">
            Customer care
          </p>

          <h1 className="max-w-xl text-5xl font-light tracking-[-0.05em] text-[#171714] small:text-7xl">
            We are here to help.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-7 text-[#625e56]">
            Send an inquiry, report a problem, request an exchange or begin a
            return. Include your order number and a clear image when relevant.
          </p>

          <div className="mt-10 space-y-6 border-t border-[#cbc5ba] pt-8">
            <div>
              <h2 className="text-lg font-medium">Response time</h2>
              <p className="mt-1 text-sm text-[#716c63]">
                We normally respond within one business day.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-medium">Before returning an item</h2>
              <p className="mt-1 text-sm leading-6 text-[#716c63]">
                Keep the product unused and retain its original packaging until
                your return request is approved.
              </p>
            </div>
          </div>
        </section>

        <SupportForm />
      </div>
    </main>
  )
}