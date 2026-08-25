import LocalizedClientLink from "@modules/common/components/localized-client-link"

const EmptyCartMessage = () => {
  return (
    <section
      className="flex min-h-[460px] flex-col items-center justify-center rounded-[2rem] border border-[#ded9cf] bg-white px-6 py-20 text-center"
      data-testid="empty-cart-message"
    >
      <span className="rounded-full bg-[#f3efe7] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806b50]">
        Your bag is empty
      </span>

      <h2 className="mt-7 text-4xl font-medium tracking-[-0.04em] text-[#202320]">
        Ready to find something considered?
      </h2>

      <p className="mt-5 max-w-lg text-sm leading-7 text-[#747873]">
        Explore the Omnixa collection and add the pieces that fit naturally
        into your everyday life.
      </p>

      <LocalizedClientLink
        href="/store"
        className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-[#171a19] px-7 text-sm font-medium text-white transition-colors hover:bg-[#343834]"
      >
        Explore the collection
      </LocalizedClientLink>
    </section>
  )
}

export default EmptyCartMessage