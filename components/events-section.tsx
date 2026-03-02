"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-animations"
import { Calendar, MapPin, ArrowRight } from "lucide-react"

const events = [
  {
    title: "Spring Couture Preview",
    date: "April 18, 2026",
    location: "Bana La Mode Atelier, Paris",
    description:
      "An exclusive first look at our Spring 2026 couture collection, featuring live atelier demonstrations and champagne reception.",
    image: "/images/event.jpg",
    tag: "EXCLUSIVE",
  },
  {
    title: "Heritage Textile Exhibition",
    date: "May 22, 2026",
    location: "National Museum of Art",
    description:
      "A curated exhibition celebrating the rich textile traditions that inspire our Heritage Collection, featuring rare fabric specimens.",
    image: "/images/gallery-3.jpg",
    tag: "EXHIBITION",
  },
  {
    title: "Bespoke Masterclass",
    date: "June 14, 2026",
    location: "Bana La Mode Academy",
    description:
      "An intimate masterclass with our head couturier, exploring the art of bespoke tailoring and fabric selection for discerning clients.",
    image: "/images/hero-2.jpg",
    tag: "WORKSHOP",
  },
]

export function EventsSection() {
  const [titleRef, titleRevealed] = useScrollReveal<HTMLDivElement>()
  const [cardsRef, cardsRevealed] = useScrollReveal<HTMLDivElement>()

  return (
    <section id="events" className="relative py-24 lg:py-32">
      <div className="noise-overlay absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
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
            UPCOMING
          </span>
          <h2
            className="mb-4 text-4xl font-light tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Events & Showcases
          </h2>
          <div className="mx-auto h-px w-16 bg-primary/40" />
        </div>

        {/* Events Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-8 lg:grid-cols-3"
        >
          {events.map((event, i) => (
            <div
              key={event.title}
              className="glass group overflow-hidden transition-all duration-700 hover:border-primary/30"
              style={{
                opacity: cardsRevealed ? 1 : 0,
                transform: cardsRevealed ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.8s ease ${i * 0.15}s`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/20" />
                <span
                  className="absolute left-4 top-4 bg-primary/10 px-3 py-1 text-[8px] tracking-[0.3em] text-primary backdrop-blur-sm"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {event.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3
                  className="mb-3 text-xl font-light text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {event.title}
                </h3>

                <div className="mb-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar
                      size={12}
                      className="text-primary/60"
                      strokeWidth={1}
                    />
                    <span
                      className="text-[10px] tracking-wider text-foreground/50"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {event.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin
                      size={12}
                      className="text-primary/60"
                      strokeWidth={1}
                    />
                    <span
                      className="text-[10px] tracking-wider text-foreground/50"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {event.location}
                    </span>
                  </div>
                </div>

                <p
                  className="mb-6 text-[11px] leading-relaxed tracking-wider text-foreground/40"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {event.description}
                </p>

                <button
                  className="group/btn flex items-center gap-2 text-[10px] tracking-[0.25em] text-primary transition-all duration-300 hover:gap-4"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  RSVP NOW
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
