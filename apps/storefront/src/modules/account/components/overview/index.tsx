import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const profileCompletion = getProfileCompletion(customer)
  const addressCount = customer?.addresses?.length || 0
  const orderCount = orders?.length || 0

  return (
    <div className="min-w-0" data-testid="overview-page-wrapper">
      <section className="rounded-[2rem] border border-[#e2ddd4] bg-white p-6 small:p-8">
        <div className="flex flex-col gap-4 border-b border-[#ebe7df] pb-7 large:flex-row large:items-end large:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#758078]">
              Account overview
            </p>

            <h2
              className="text-3xl font-medium tracking-[-0.035em] text-[#202320]"
              data-testid="welcome-message"
              data-value={customer?.first_name}
            >
              Hello, {customer?.first_name || "there"}.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#6d736d]">
              Manage your account details and keep track of your purchases.
            </p>
          </div>

          <p className="text-xs text-[#858b85]">
            Signed in as{" "}
            <span
              className="break-all font-medium text-[#465049]"
              data-testid="customer-email"
              data-value={customer?.email}
            >
              {customer?.email}
            </span>
          </p>
        </div>

        <div className="grid gap-4 py-7 small:grid-cols-3">
          <MetricCard
            label="Profile"
            value={`${profileCompletion}%`}
            detail="completed"
            dataTestId="customer-profile-completion"
            dataValue={profileCompletion}
          />
          <MetricCard
            label="Addresses"
            value={`${addressCount}`}
            detail="saved"
            dataTestId="addresses-count"
            dataValue={addressCount}
          />
          <MetricCard
            label="Orders"
            value={`${orderCount}`}
            detail="placed"
          />
        </div>

        <div className="grid gap-3 border-t border-[#ebe7df] pt-6 small:grid-cols-3">
          <QuickLink href="/account/profile" label="Edit profile" />
          <QuickLink href="/account/addresses" label="Manage addresses" />
          <QuickLink href="/account/orders" label="View all orders" />
        </div>
      </section>

      <section className="mt-6 rounded-[2rem] border border-[#e2ddd4] bg-white p-6 small:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#858b85]">
              Purchase history
            </p>
            <h2 className="text-xl font-medium tracking-[-0.02em] text-[#202320]">
              Recent orders
            </h2>
          </div>

          {orderCount > 0 && (
            <LocalizedClientLink
              href="/account/orders"
              className="text-sm font-medium text-[#4d6051] underline decoration-[#b6c0b7] underline-offset-4"
            >
              View all
            </LocalizedClientLink>
          )}
        </div>

        <ul className="flex flex-col gap-3" data-testid="orders-wrapper">
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                data-testid="order-wrapper"
                data-value={order.id}
              >
                <LocalizedClientLink
                  href={`/account/orders/details/${order.id}`}
                  className="grid gap-4 rounded-[1.25rem] border border-[#e7e3dc] bg-[#faf9f6] p-4 transition-colors hover:border-[#cdd6cd] small:grid-cols-[1fr_0.7fr_0.8fr_auto] small:items-center"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8a908a]">
                      Date placed
                    </p>
                    <p
                      className="mt-1 text-sm font-medium text-[#303530]"
                      data-testid="order-created-date"
                    >
                      {new Date(order.created_at).toLocaleDateString("en", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8a908a]">
                      Order
                    </p>
                    <p
                      className="mt-1 font-mono text-sm text-[#303530]"
                      data-testid="order-id"
                      data-value={order.display_id}
                    >
                      #{order.display_id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8a908a]">
                      Total
                    </p>
                    <p
                      className="mt-1 text-sm font-medium text-[#303530]"
                      data-testid="order-amount"
                    >
                      {convertToLocale({
                        amount: order.total,
                        currency_code: order.currency_code,
                      })}
                    </p>
                  </div>

                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8ddd7] bg-white text-[#465049]"
                    data-testid="open-order-button"
                  >
                    <span className="sr-only">
                      Go to order #{order.display_id}
                    </span>
                    <ChevronDown className="-rotate-90" />
                  </span>
                </LocalizedClientLink>
              </li>
            ))
          ) : (
            <li
              className="rounded-[1.5rem] border border-dashed border-[#d8d3ca] bg-[#faf9f6] px-6 py-10 text-center"
              data-testid="no-orders-message"
            >
              <p className="font-medium text-[#303530]">No recent orders</p>
              <p className="mt-2 text-sm text-[#777d77]">
                Your purchases will appear here after checkout.
              </p>
            </li>
          )}
        </ul>
      </section>
    </div>
  )
}

type MetricCardProps = {
  label: string
  value: string
  detail: string
  dataTestId?: string
  dataValue?: number
}

const MetricCard = ({
  label,
  value,
  detail,
  dataTestId,
  dataValue,
}: MetricCardProps) => {
  return (
    <div className="rounded-[1.25rem] border border-[#e7e3dc] bg-[#faf9f6] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#858b85]">
        {label}
      </p>
      <div className="mt-4 flex items-end gap-2">
        <span
          className="text-3xl font-medium leading-none tracking-[-0.03em] text-[#202320]"
          data-testid={dataTestId}
          data-value={dataValue}
        >
          {value}
        </span>
        <span className="text-xs uppercase tracking-[0.1em] text-[#858b85]">
          {detail}
        </span>
      </div>
    </div>
  )
}

const QuickLink = ({ href, label }: { href: string; label: string }) => {
  return (
    <LocalizedClientLink
      href={href}
      className="flex items-center justify-between rounded-xl bg-[#f5f3ee] px-4 py-3 text-sm font-medium text-[#3d493f] transition-colors hover:bg-[#e9eee8]"
    >
      {label}
      <ChevronDown className="-rotate-90" />
    </LocalizedClientLink>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (address) => address.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview