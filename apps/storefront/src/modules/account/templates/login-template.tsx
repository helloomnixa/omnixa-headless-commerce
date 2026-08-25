"use client"

import { useState } from "react"

import Register from "@modules/account/components/register"
import Login from "@modules/account/components/login"

export enum LOGIN_VIEW {
  SIGN_IN = "sign-in",
  REGISTER = "register",
}

const LoginTemplate = () => {
  const [currentView, setCurrentView] = useState<LOGIN_VIEW>(
    LOGIN_VIEW.SIGN_IN
  )

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f5f2eb] px-4 py-8 small:px-6 small:py-12">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[#dfdad0] bg-white shadow-[0_28px_80px_rgba(32,35,32,0.08)] large:grid-cols-[0.85fr_1.15fr]">
        <aside className="relative hidden min-h-[680px] flex-col justify-between overflow-hidden bg-[#202a23] p-10 text-white large:flex">
          <div
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 -left-28 h-96 w-96 rounded-full bg-[#758578]/15"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="text-lg font-semibold tracking-[0.26em]">OMNIXA</p>
          </div>

          <div className="relative max-w-md">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#b9c7ba]">
              Your personal space
            </p>

            <h2 className="text-4xl font-medium leading-[1.08] tracking-[-0.04em]">
              A considered way to shop.
            </h2>

            <p className="mt-5 max-w-sm text-base leading-7 text-white/70">
              Keep your details secure, revisit previous purchases and move
              through checkout with less friction.
            </p>

            <div className="mt-10 grid gap-4 border-t border-white/15 pt-7">
              <div className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs">
                  01
                </span>
                <span className="text-sm text-white/80">
                  Faster, simpler checkout
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs">
                  02
                </span>
                <span className="text-sm text-white/80">
                  Order history in one place
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-xs">
                  03
                </span>
                <span className="text-sm text-white/80">
                  Saved addresses and profile
                </span>
              </div>
            </div>
          </div>

          <p className="relative text-xs uppercase tracking-[0.18em] text-white/40">
            Omnixa customer account
          </p>
        </aside>

        <main className="flex min-h-[640px] flex-col justify-center px-6 py-10 small:px-10 large:px-16">
          <div className="mb-10 large:hidden">
            <p className="text-base font-semibold tracking-[0.24em] text-[#202320]">
              OMNIXA
            </p>
          </div>

          <div className="mb-8 flex items-center gap-3">
            <span
              className={`h-1.5 w-8 rounded-full ${
                currentView === LOGIN_VIEW.SIGN_IN
                  ? "bg-[#26352b]"
                  : "bg-[#d7ddd5]"
              }`}
            />
            <span
              className={`h-1.5 w-8 rounded-full ${
                currentView === LOGIN_VIEW.REGISTER
                  ? "bg-[#26352b]"
                  : "bg-[#d7ddd5]"
              }`}
            />
          </div>

          {currentView === LOGIN_VIEW.SIGN_IN ? (
            <Login setCurrentView={setCurrentView} />
          ) : (
            <Register setCurrentView={setCurrentView} />
          )}
        </main>
      </div>
    </div>
  )
}

export default LoginTemplate