"use client"

import { ArrowRightOnRectangle } from "@medusajs/icons"
import { clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"

import { signout } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const route = usePathname()
  const { countryCode } = useParams() as { countryCode: string }

  const handleLogout = async () => {
    await signout(countryCode)
  }

  return (
    <div>
      <div className="small:hidden" data-testid="mobile-account-nav">
        {route !== `/${countryCode}/account` ? (
          <LocalizedClientLink
            href="/account"
            className="mb-4 flex w-fit items-center gap-x-2 rounded-full border border-[#ded9cf] bg-white px-4 py-2 text-sm font-medium text-[#354239]"
            data-testid="account-main-link"
          >
            <ChevronDown className="rotate-90" />
            <span>Back to account</span>
          </LocalizedClientLink>
        ) : (
          <div className="mb-6">
            <div className="rounded-[1.5rem] bg-[#202a23] p-5 text-white">
              <p className="text-xs uppercase tracking-[0.18em] text-white/50">
                Welcome back
              </p>
              <p className="mt-2 text-2xl font-medium">
                {customer?.first_name || "Member"}
              </p>
              <p className="mt-1 break-all text-sm text-white/60">
                {customer?.email}
              </p>
            </div>

            <nav className="mt-3 overflow-hidden rounded-[1.5rem] border border-[#e2ddd4] bg-white">
              <MobileNavLink
                href="/account/profile"
                label="Profile"
                icon={<User size={20} />}
                dataTestId="profile-link"
              />
              <MobileNavLink
                href="/account/addresses"
                label="Addresses"
                icon={<MapPin size={20} />}
                dataTestId="addresses-link"
              />
              <MobileNavLink
                href="/account/orders"
                label="Orders"
                icon={<Package size={20} />}
                dataTestId="orders-link"
              />

              <button
                type="button"
                className="flex w-full items-center justify-between border-t border-[#ebe7df] px-5 py-4 text-sm font-medium text-[#6d4b45]"
                onClick={handleLogout}
                data-testid="logout-button"
              >
                <span className="flex items-center gap-3">
                  <ArrowRightOnRectangle />
                  Log out
                </span>
                <ChevronDown className="-rotate-90" />
              </button>
            </nav>
          </div>
        )}
      </div>

      <div
        className="hidden rounded-[1.75rem] border border-[#e2ddd4] bg-white p-4 small:block small:sticky small:top-24"
        data-testid="account-nav"
      >
        <div className="border-b border-[#ebe7df] px-3 pb-5 pt-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#858b85]">
            Signed in
          </p>
          <p className="mt-2 font-medium text-[#202320]">
            {customer?.first_name || "Omnixa member"}
          </p>
          <p className="mt-1 break-all text-xs leading-5 text-[#777d77]">
            {customer?.email}
          </p>
        </div>

        <nav className="py-4">
          <ul className="flex flex-col gap-1">
            <li>
              <AccountNavLink
                href="/account"
                route={route}
                data-testid="overview-link"
              >
                Overview
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/profile"
                route={route}
                data-testid="profile-link"
              >
                Profile
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/addresses"
                route={route}
                data-testid="addresses-link"
              >
                Addresses
              </AccountNavLink>
            </li>
            <li>
              <AccountNavLink
                href="/account/orders"
                route={route}
                data-testid="orders-link"
              >
                Orders
              </AccountNavLink>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 border-t border-[#ebe7df] px-3 pt-5 text-sm font-medium text-[#76534c] transition-colors hover:text-[#4f332e]"
          data-testid="logout-button"
        >
          <ArrowRightOnRectangle />
          Log out
        </button>
      </div>
    </div>
  )
}

type MobileNavLinkProps = {
  href: string
  label: string
  icon: React.ReactNode
  dataTestId: string
}

const MobileNavLink = ({
  href,
  label,
  icon,
  dataTestId,
}: MobileNavLinkProps) => {
  return (
    <LocalizedClientLink
      href={href}
      className="flex items-center justify-between border-b border-[#ebe7df] px-5 py-4 text-sm font-medium text-[#303530] last:border-b-0"
      data-testid={dataTestId}
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      <ChevronDown className="-rotate-90" />
    </LocalizedClientLink>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
  "data-testid"?: string
}

const AccountNavLink = ({
  href,
  route,
  children,
  "data-testid": dataTestId,
}: AccountNavLinkProps) => {
  const { countryCode } = useParams() as { countryCode: string }
  const accountRoute = route.split(countryCode)[1] || "/account"

  const active =
    accountRoute === href ||
    (href !== "/account" && accountRoute.startsWith(`${href}/`))

  return (
    <LocalizedClientLink
      href={href}
      className={clx(
        "block rounded-xl px-3 py-2.5 text-sm font-medium text-[#6e746e] transition-colors hover:bg-[#f5f3ee] hover:text-[#202320]",
        {
          "bg-[#202a23] text-white hover:bg-[#202a23] hover:text-white":
            active,
        }
      )}
      data-testid={dataTestId}
    >
      {children}
    </LocalizedClientLink>
  )
}

export default AccountNav