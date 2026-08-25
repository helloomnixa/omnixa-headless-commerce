import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div className="flex w-full max-w-md flex-col" data-testid="login-page">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#758078]">
        Member access
      </p>

      <h1 className="text-4xl font-medium tracking-[-0.04em] text-[#202320]">
        Welcome back.
      </h1>

      <p className="mb-8 mt-4 max-w-sm text-base leading-7 text-[#686e68]">
        Sign in to manage your details, saved addresses and recent orders.
      </p>

      {message?.state === "verification_required" && (
        <div
          className="mb-6 w-full rounded-2xl border border-[#ccd8cc] bg-[#f0f5ef] p-4 text-sm leading-6 text-[#36443a]"
          data-testid="login-verification-message"
        >
          We sent a verification link to <strong>{message.email}</strong>.
          Please verify your email, then sign in.
        </div>
      )}

      <form className="w-full" action={formAction}>
        <div className="flex w-full flex-col gap-y-3">
          <Input
            label="Email"
            name="email"
            type="email"
            title="Enter a valid email address."
            autoComplete="email"
            required
            data-testid="email-input"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            data-testid="password-input"
          />
        </div>

        <ErrorMessage
          error={message?.state === "error" ? message.error : null}
          data-testid="login-error-message"
        />

        <SubmitButton
          data-testid="sign-in-button"
          className="!mt-6 !h-12 !w-full !rounded-full !bg-[#202a23] !text-sm !font-medium !text-white hover:!bg-[#354239]"
        >
          Sign in
        </SubmitButton>
      </form>

      <div className="mt-7 border-t border-[#ebe7df] pt-6 text-sm text-[#686e68]">
        New to Omnixa?{" "}
        <button
          type="button"
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="font-semibold text-[#35483a] underline decoration-[#aeb9b0] underline-offset-4 transition-colors hover:text-[#202320]"
          data-testid="register-button"
        >
          Create an account
        </button>
      </div>
    </div>
  )
}

export default Login