import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"
import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  if (!customer) {
    return <div className="flex-1">{children}</div>
  }

  return (
    <div
      className="flex-1 bg-[#f5f2eb] py-8 small:py-12"
      data-testid="account-page"
    >
      <div className="content-container mx-auto h-full w-full max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#758078]">
            Omnixa membership
          </p>

          <h1 className="text-3xl font-medium tracking-[-0.035em] text-[#202320] small:text-4xl">
            Customer account
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 small:grid-cols-[250px_minmax(0,1fr)] small:items-start">
          <aside>
            <AccountNav customer={customer} />
          </aside>

          <main className="min-w-0">{children}</main>
        </div>

        <section className="mt-8 flex flex-col gap-6 rounded-[2rem] border border-[#dfe3dc] bg-[#e8eee7] p-6 small:flex-row small:items-center small:justify-between small:p-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#68766b]">
              Customer care
            </p>
            <h2 className="text-xl font-medium tracking-[-0.02em] text-[#202320]">
              Need help with your account?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#626962]">
              Find answers about orders, delivery, returns and account
              management through our customer service page.
            </p>
          </div>

          <div className="shrink-0">
            <UnderlineLink href="/customer-service">
              Customer service
            </UnderlineLink>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AccountLayout