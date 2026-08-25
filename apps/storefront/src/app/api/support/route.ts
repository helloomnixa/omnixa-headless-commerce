import { randomUUID } from "node:crypto"
import { appendFile, mkdir, writeFile } from "node:fs/promises"
import { join } from "node:path"

const allowedTypes = new Set([
  "inquiry",
  "complaint",
  "exchange",
  "return",
])

const allowedImageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
}

const maximumImageSize = 5 * 1024 * 1024

const readText = (formData: FormData, key: string) =>
  String(formData.get(key) || "").trim()

export async function POST(request: Request) {
  try {
    const formData = await request.formData()

    const type = readText(formData, "type")
    const reason = readText(formData, "reason")
    const name = readText(formData, "name")
    const email = readText(formData, "email")
    const orderNumber = readText(formData, "order_number")
    const subject = readText(formData, "subject")
    const message = readText(formData, "message")

    if (!allowedTypes.has(type)) {
      return Response.json(
        { error: "Select a valid request type." },
        { status: 400 }
      )
    }

    if (!reason || !name || !email || !subject || !message) {
      return Response.json(
        { error: "Complete all required fields." },
        { status: 400 }
      )
    }

    if (type !== "inquiry" && !orderNumber) {
      return Response.json(
        { error: "Order number is required for this request." },
        { status: 400 }
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      )
    }

    if (
      name.length > 120 ||
      email.length > 200 ||
      subject.length > 160 ||
      message.length > 3000
    ) {
      return Response.json(
        { error: "One or more fields are too long." },
        { status: 400 }
      )
    }

    const date = new Date()
    const dateCode = date.toISOString().slice(0, 10).replaceAll("-", "")
    const reference = `OMN-${dateCode}-${randomUUID()
      .slice(0, 8)
      .toUpperCase()}`

    const supportDirectory = join(process.cwd(), ".support-requests")
    await mkdir(supportDirectory, { recursive: true })

    let attachmentName: string | null = null
    const attachment = formData.get("attachment")

    if (attachment instanceof File && attachment.size > 0) {
      const extension = allowedImageTypes[attachment.type]

      if (!extension) {
        return Response.json(
          { error: "Only JPG, PNG and WebP images are accepted." },
          { status: 400 }
        )
      }

      if (attachment.size > maximumImageSize) {
        return Response.json(
          { error: "The attached image must be smaller than 5 MB." },
          { status: 400 }
        )
      }

      attachmentName = `${reference}.${extension}`

      await writeFile(
        join(supportDirectory, attachmentName),
        new Uint8Array(await attachment.arrayBuffer())
      )
    }

    const record = {
      reference,
      type,
      reason,
      name,
      email,
      order_number: orderNumber || null,
      subject,
      message,
      attachment: attachmentName,
      status: "new",
      created_at: date.toISOString(),
    }

    await appendFile(
      join(supportDirectory, "tickets.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8"
    )

    return Response.json({ reference }, { status: 201 })
  } catch {
    return Response.json(
      { error: "The request could not be saved. Please try again." },
      { status: 500 }
    )
  }
}