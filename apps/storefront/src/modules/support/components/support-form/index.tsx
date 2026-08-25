"use client"

import { FormEvent, useState } from "react"

type RequestType = "inquiry" | "complaint" | "exchange" | "return"

const requestReasons: Record<RequestType, string[]> = {
  inquiry: [
    "Product information",
    "Order information",
    "Shipping information",
    "Other question",
  ],
  complaint: [
    "Damaged product",
    "Delayed delivery",
    "Wrong product received",
    "Poor product quality",
    "Other complaint",
  ],
  exchange: [
    "Need a different size",
    "Need a different color",
    "Damaged product",
    "Wrong product received",
    "Other exchange reason",
  ],
  return: [
    "Damaged product",
    "Wrong product received",
    "Product not as expected",
    "Changed my mind",
    "Other return reason",
  ],
}

const fieldClass =
  "w-full border border-[#d5d0c7] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#171714]"

const SupportForm = () => {
  const [requestType, setRequestType] = useState<RequestType>("inquiry")
  const [submitting, setSubmitting] = useState(false)
  const [reference, setReference] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    setSubmitting(true)
    setReference("")
    setError("")

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        body: new FormData(form),
      })

      const result = (await response.json()) as {
        reference?: string
        error?: string
      }

      if (!response.ok || !result.reference) {
        throw new Error(result.error || "Unable to submit your request.")
      }

      setReference(result.reference)
      form.reset()
      setRequestType("inquiry")
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to submit your request."
      )
    } finally {
      setSubmitting(false)
    }
  }

  const requiresOrderNumber = requestType !== "inquiry"

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#d9d4ca] bg-white p-6 small:p-10"
    >
      <div className="grid gap-5 small:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm">
          Request type
          <select
            name="type"
            value={requestType}
            onChange={(event) =>
              setRequestType(event.target.value as RequestType)
            }
            className={fieldClass}
            required
          >
            <option value="inquiry">Inquiry</option>
            <option value="complaint">Complaint</option>
            <option value="exchange">Exchange product</option>
            <option value="return">Return product</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Reason
          <select name="reason" className={fieldClass} required>
            {requestReasons[requestType].map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Full name
          <input
            name="name"
            type="text"
            className={fieldClass}
            autoComplete="name"
            maxLength={120}
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm">
          Email
          <input
            name="email"
            type="email"
            className={fieldClass}
            autoComplete="email"
            maxLength={200}
            required
          />
        </label>

        {requiresOrderNumber && (
          <label className="flex flex-col gap-2 text-sm small:col-span-2">
            Order number
            <input
              name="order_number"
              type="text"
              className={fieldClass}
              placeholder="Example: #1024"
              maxLength={80}
              required
            />
          </label>
        )}

        <label className="flex flex-col gap-2 text-sm small:col-span-2">
          Subject
          <input
            name="subject"
            type="text"
            className={fieldClass}
            maxLength={160}
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm small:col-span-2">
          How can we help?
          <textarea
            name="message"
            className={`${fieldClass} min-h-40 resize-y`}
            placeholder={
              requestType === "return"
                ? "Explain why you would like to return the product."
                : requestType === "exchange"
                  ? "Tell us which size or color you need."
                  : "Describe your request in detail."
            }
            maxLength={3000}
            required
          />
        </label>

        <label className="flex flex-col gap-2 text-sm small:col-span-2">
          Attach an image (optional)
          <input
            name="attachment"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="w-full border border-dashed border-[#bbb4a8] bg-[#faf9f6] px-4 py-6 text-sm"
          />
          <span className="text-xs text-[#716c63]">
            JPG, PNG or WebP. Maximum file size: 5 MB.
          </span>
        </label>
      </div>

      {reference && (
        <div className="mt-6 border border-[#aec5af] bg-[#f0f7f0] p-4 text-sm">
          Your request was received. Reference:{" "}
          <strong>{reference}</strong>
        </div>
      )}

      {error && (
        <div className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-7 w-full bg-[#171714] px-6 py-4 text-sm uppercase tracking-[0.16em] text-white transition hover:bg-[#35352f] disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send request"}
      </button>
    </form>
  )
}

export default SupportForm