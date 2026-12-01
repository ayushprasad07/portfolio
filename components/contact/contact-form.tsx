"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { personal } from "@/data/personal"
import { contactSchema, type ContactValues } from "@/lib/validations/contact"

const fieldClass =
  "h-11 rounded-none border-border bg-transparent px-3 font-mono text-sm text-white shadow-none placeholder:text-muted focus-visible:border-primary focus-visible:ring-0"

type Status = "idle" | "success" | "error" | "fallback"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [fallbackValues, setFallbackValues] = useState<ContactValues | null>(null)
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      company: "",
    },
  })

  async function onSubmit(data: ContactValues) {
    setStatus("idle")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const payload = (await response.json()) as { error?: string }
      if (response.ok) {
        setStatus("success")
        form.reset()
        return
      }
      if (payload.error === "not_configured") {
        setFallbackValues(data)
        setStatus("fallback")
        return
      }
      setStatus("error")
    } catch {
      setStatus("error")
    }
  }

  const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(fallbackValues?.subject || "Portfolio inquiry")}&body=${encodeURIComponent(
    `Name: ${fallbackValues?.name ?? ""}\nEmail: ${fallbackValues?.email ?? ""}\n\n${fallbackValues?.message ?? ""}`,
  )}`

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="relative space-y-4 border border-border p-4 sm:p-6"
    >
      <Field
        id="name"
        label="Name"
        error={form.formState.errors.name?.message}
      >
        <Input
          id="name"
          autoComplete="name"
          aria-invalid={Boolean(form.formState.errors.name)}
          aria-describedby={form.formState.errors.name ? "name-error" : undefined}
          className={fieldClass}
          {...form.register("name")}
        />
      </Field>
      <Field
        id="email"
        label="Email"
        error={form.formState.errors.email?.message}
      >
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(form.formState.errors.email)}
          aria-describedby={form.formState.errors.email ? "email-error" : undefined}
          className={fieldClass}
          {...form.register("email")}
        />
      </Field>
      <Field
        id="subject"
        label="Subject"
        error={form.formState.errors.subject?.message}
      >
        <Input
          id="subject"
          autoComplete="off"
          aria-invalid={Boolean(form.formState.errors.subject)}
          aria-describedby={form.formState.errors.subject ? "subject-error" : undefined}
          className={fieldClass}
          {...form.register("subject")}
        />
      </Field>
      <Field
        id="message"
        label="Message"
        error={form.formState.errors.message?.message}
      >
        <Textarea
          id="message"
          rows={6}
          aria-invalid={Boolean(form.formState.errors.message)}
          aria-describedby={form.formState.errors.message ? "message-error" : undefined}
          className="min-h-36 rounded-none border-border bg-transparent px-3 py-2 font-mono text-sm text-white shadow-none placeholder:text-muted focus-visible:border-primary focus-visible:ring-0"
          {...form.register("message")}
        />
      </Field>
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...form.register("company")} />
      </div>
      <Button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="h-11 rounded-none border border-primary bg-transparent px-5 font-mono text-base text-white hover:bg-primary/15"
      >
        {form.formState.isSubmitting ? "Sending..." : "Send"}
      </Button>
      <div aria-live="polite" className="text-sm leading-6">
        {status === "success" ? (
          <p className="text-white">Message sent. I&apos;ll get back to you soon.</p>
        ) : null}
        {status === "error" ? (
          <p className="text-[#E06C75]" role="alert">
            The message could not be sent. You can also email{" "}
            <a className="underline" href={`mailto:${personal.email}`}>
              {personal.email}
            </a>
            .
          </p>
        ) : null}
        {status === "fallback" ? (
          <p className="text-muted">
            Email delivery is not configured on the server yet.{" "}
            <a className="text-primary underline" href={mailto}>
              Send this message with your email app
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-muted">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-[#E06C75]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
