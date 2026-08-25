"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="flex w-full max-w-lg flex-col" data-testid="register-page">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#758078]">
        Omnixa membership
      </p>

      <h1 className="text-4xl font-medium tracking-[-0.04em] text-[#202320]">
        Create your account.
      </h1>

      <p className="mb-7 mt-4 max-w-md text-base leading-7 text-[#686e68]">
        Save your details, follow your orders and enjoy a smoother checkout.
      </p>

      {message?.state === "verification_required" && (
        <div
          className="mb-6 w-full rounded-2xl border border-[#ccd8cc] bg-[#f0f5ef] p-4 text-sm leading-6 text-[#36443a]"
          data-testid="register-verification-message"
        >
          We sent a verification link to <strong>{message.email}</strong>.
          Please check your inbox to verify your email, then sign in.
        </div>
      )}

      <form className="flex w-full flex-col" action={formAction}>
        <div className="grid w-full gap-3 small:grid-cols-2">
          <Input
            label="First name"
            name="first_name"
            required
            autoComplete="given-name"
            data-testid="first-name-input"
          />

          <Input
            label="Last name"
            name="last_name"
            required
            autoComplete="family-name"
            data-testid="last-name-input"
          />

          <Input
            label="Email"
            name="email"
            required
            type="email"
            autoComplete="email"
            data-testid="email-input"
          />

          <Input
            label="Phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            data-testid="phone-input"
          />

          <div className="small:col-span-2">
            <Input
              label="Password"
              name="password"
              required
              type="password"
              autoComplete="new-password"
              data-testid="password-input"
            />
          </div>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 text-left">
          <input
            name="marketing_opt_in"
            type="checkbox"
            value="true"
            className="mt-1 h-4 w-4 accent-[#171714]"
            data-testid="marketing-opt-in"
          />
          <span className="text-sm leading-6 text-[#625e56]">
            Email me about new arrivals, exclusive products and special offers.
          </span>
        </label>        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="register-error"
        />

        <p className="mt-5 text-xs leading-5 text-[#777d77]">
          By creating an account, you agree to Omnixa&apos;s{" "}
          <LocalizedClientLink
            href="/content/privacy-policy"
            className="font-medium underline underline-offset-4"
          >
            Privacy Policy
          </LocalizedClientLink>{" "}
          and{" "}
          <LocalizedClientLink
            href="/content/terms-of-use"
            className="font-medium underline underline-offset-4"
          >
            Terms of Use
          </LocalizedClientLink>
          .
        </p>

        <SubmitButton
          className="!mt-6 !h-12 !w-full !rounded-full !bg-[#202a23] !text-sm !font-medium !text-white hover:!bg-[#354239]"
          data-testid="register-button"
        >
          Create account
        </SubmitButton>
      </form>

      <div className="mt-7 border-t border-[#ebe7df] pt-6 text-sm text-[#686e68]">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="font-semibold text-[#35483a] underline decoration-[#aeb9b0] underline-offset-4 transition-colors hover:text-[#202320]"
        >
          Sign in
        </button>
      </div>
    </div>
  )
}

export default Register