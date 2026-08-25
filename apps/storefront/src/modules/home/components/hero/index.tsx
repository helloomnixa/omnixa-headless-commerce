import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#d9d2c5] bg-[#f3efe7]">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(181,151,112,0.24),transparent_36%)]"
      />

      <div className="content-container grid min-h-[calc(100vh-4rem)] items-center gap-14 py-16 small:grid-cols-[1.08fr_0.92fr] small:py-24">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#806b50]">
            Curated for modern living
          </p>

          <h1 className="max-w-2xl text-5xl font-medium leading-[0.98] tracking-[-0.05em] text-[#171a19] small:text-7xl">
            Objects with purpose.
            <span className="mt-2 block font-serif font-normal italic text-[#806b50]">
              Style that lasts.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-[#5f625f] small:text-lg">
            Discover thoughtful essentials selected for their quality,
            simplicity, and ability to make everyday spaces feel exceptional.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LocalizedClientLink
              href="/store"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#171a19] px-7 text-sm font-medium text-white transition-colors hover:bg-[#353936]"
            >
              Explore the collection
            </LocalizedClientLink>

            <a
              href="#featured"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#b9b2a6] px-7 text-sm font-medium text-[#171a19] transition-colors hover:bg-white/60"
            >
              View featured pieces
            </a>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-5 border-t border-[#d9d2c5] pt-6">
            <div>
              <dt className="text-xl font-semibold text-[#171a19]">48h</dt>
              <dd className="mt-1 text-xs text-[#6d706d]">Fast dispatch</dd>
            </div>
            <div>
              <dt className="text-xl font-semibold text-[#171a19]">30 days</dt>
              <dd className="mt-1 text-xs text-[#6d706d]">Easy returns</dd>
            </div>
            <div>
              <dt className="text-xl font-semibold text-[#171a19]">Secure</dt>
              <dd className="mt-1 text-xs text-[#6d706d]">Protected checkout</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-6 rounded-[3rem] border border-white/60 bg-white/20 backdrop-blur-sm" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-[#c8b69c] p-7 shadow-[0_30px_80px_rgba(62,49,33,0.18)]">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.42),transparent_45%)]" />

            <div className="relative flex h-full flex-col justify-between rounded-[1.9rem] border border-white/40 bg-[#e7ddd0]/75 p-7 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5e513f]">
                  New arrival
                </span>
                <span className="text-xs text-[#6b5d49]">01 / 04</span>
              </div>

              <div className="mx-auto flex aspect-square w-[78%] items-center justify-center rounded-full bg-[#b49a78] shadow-[inset_0_0_80px_rgba(70,49,25,0.16)]">
                <div className="h-[66%] w-[42%] rounded-t-[48%] rounded-b-[34%] bg-[#efe8de] shadow-[0_24px_40px_rgba(57,43,28,0.22)]">
                  <div className="mx-auto mt-[18%] h-[44%] w-[58%] rounded-full bg-[#9a7d5b]/35" />
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-[#bba990] pt-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#75644e]">
                    Omnixa Selection
                  </p>
                  <p className="mt-2 text-xl font-medium text-[#2b2925]">
                    Form No. 01
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#2b2925]">
                  $89
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero