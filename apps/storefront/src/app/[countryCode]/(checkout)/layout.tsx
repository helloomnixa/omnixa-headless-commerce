import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen w-full bg-[#faf9f6]">
      <header className="h-16 border-b border-[#ded9cf] bg-[#faf9f6]/95 backdrop-blur-lg">
        <nav className="content-container flex h-full items-center justify-between">
          <LocalizedClientLink
            href="/cart"
            className="flex flex-1 basis-0 items-center gap-x-2 text-xs font-medium text-[#747873] transition-colors hover:text-[#202320]"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden small:block">Back to bag</span>
            <span className="block small:hidden">Back</span>
          </LocalizedClientLink>

          <LocalizedClientLink
            href="/"
            className="text-lg font-semibold uppercase tracking-[0.32em] text-[#171a19]"
            data-testid="store-link"
          >
            Omnixa
          </LocalizedClientLink>

          <div className="flex flex-1 basis-0 justify-end">
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-[#858982] small:block">
              Secure checkout
            </span>
          </div>
        </nav>
      </header>

      <div className="relative" data-testid="checkout-container">
        {children}
      </div>

      <footer className="content-container flex items-center justify-between border-t border-[#ded9cf] py-6 text-[10px] uppercase tracking-[0.16em] text-[#858982]">
        <span>© {new Date().getFullYear()} Omnixa</span>
        <span>Protected checkout</span>
      </footer>
    </div>
  )
}