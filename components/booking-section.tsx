"use client"

import { useState } from "react"
import { useScrollReveal } from "@/hooks/use-scroll-animations"
import { Send, CheckCircle } from "lucide-react"

const serviceOptions = [
  "Haute Couture Consultation",
  "Bespoke Tailoring",
  "Bridal Couture",
  "Cultural Garments",
  "Personal Styling",
  "Expert Alterations",
]

export function BookingSection() {
  const [titleRef, titleRevealed] = useScrollReveal<HTMLDivElement>()
  const [formRef, formRevealed] = useScrollReveal<HTMLDivElement>()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 4000)
    setFormData({ name: "", email: "", phone: "", service: "", date: "", message: "" })
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const inputClassName =
    "w-full border border-border bg-transparent px-4 py-3 text-sm font-light text-foreground placeholder:text-foreground/30 transition-all duration-300 focus:border-primary focus:outline-none"

  return (
    <section id="booking" className="relative py-24 lg:py-32">
      <div className="noise-overlay absolute inset-0" />

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/[0.015] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/[0.015] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        {/* Section Title */}
        <div
          ref={titleRef}
          className="mb-16 text-center"
          style={{
            opacity: titleRevealed ? 1 : 0,
            transform: titleRevealed ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s ease",
          }}
        >
          <span
            className="mb-4 block text-[10px] tracking-[0.5em] text-primary"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            BEGIN YOUR JOURNEY
          </span>
          <h2
            className="mb-4 text-4xl font-light tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Book a Consultation
          </h2>
          <div className="mx-auto h-px w-16 bg-primary/40" />
          <p
            className="mx-auto mt-6 max-w-lg text-sm font-light leading-relaxed tracking-wider text-foreground/50"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Your bespoke journey begins with a private consultation. Share your
            vision, and our master couturiers will bring it to life.
          </p>
        </div>

        {/* Form */}
        <div
          ref={formRef}
          className="glass-gold p-8 lg:p-12"
          style={{
            opacity: formRevealed ? 1 : 0,
            transform: formRevealed ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s ease",
          }}
        >
          {isSubmitted ? (
            <div className="flex flex-col items-center py-12 text-center">
              <CheckCircle size={48} className="mb-6 text-primary" strokeWidth={1} />
              <h3
                className="mb-3 text-2xl font-light text-foreground"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Thank You
              </h3>
              <p
                className="text-xs tracking-wider text-foreground/50"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Our atelier will contact you within 24 hours to confirm your consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className={inputClassName}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className={inputClassName}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    PHONE NUMBER
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className={inputClassName}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    SERVICE
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className={`${inputClassName} appearance-none`}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-card text-foreground">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    PREFERRED DATE
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={inputClassName}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  />
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="mb-2 block text-[9px] tracking-[0.3em] text-primary/70"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  YOUR VISION
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your dream garment, the occasion, and any specific requirements..."
                  className={`${inputClassName} resize-none`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                />
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  type="submit"
                  className="group flex items-center gap-3 border border-primary bg-primary px-12 py-4 text-[10px] tracking-[0.3em] text-primary-foreground transition-all duration-500 hover:bg-transparent hover:text-primary"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  SUBMIT REQUEST
                  <Send size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="mt-12 flex flex-col items-center justify-center gap-8 text-center sm:flex-row sm:gap-16">
          <div>
            <span
              className="block text-[9px] tracking-[0.4em] text-primary/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              EMAIL
            </span>
            <span
              className="mt-1 block text-sm font-light text-foreground/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              atelier@banalamode.com
            </span>
          </div>
          <div className="hidden h-6 w-px bg-border sm:block" />
          <div>
            <span
              className="block text-[9px] tracking-[0.4em] text-primary/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              TELEPHONE
            </span>
            <span
              className="mt-1 block text-sm font-light text-foreground/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              +1 (212) 555-0100
            </span>
          </div>
          <div className="hidden h-6 w-px bg-border sm:block" />
          <div>
            <span
              className="block text-[9px] tracking-[0.4em] text-primary/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              ATELIER HOURS
            </span>
            <span
              className="mt-1 block text-sm font-light text-foreground/60"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              By Appointment Only
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
