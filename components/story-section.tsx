"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-animations"

const timelineEvents = [
  {
    year: "2018",
    title: "The Vision",
    description:
      "Born from a passion for cultural elegance and contemporary design, Bana La Mode was founded with a singular vision: to create fashion that transcends trends and speaks to the soul.",
  },
  {
    year: "2019",
    title: "First Atelier",
    description:
      "Our inaugural atelier opened its doors, a sacred space where master artisans and visionary designers collaborate to bring extraordinary garments to life.",
  },
  {
    year: "2021",
    title: "International Recognition",
    description:
      "Featured in Vogue, Harper's Bazaar, and exhibited at Paris Fashion Week, Bana La Mode emerged as a global voice in luxury couture.",
  },
  {
    year: "2023",
    title: "Cultural Renaissance",
    description:
      "The Heritage Collection launched, seamlessly merging ancestral textile traditions with avant-garde silhouettes, earning critical acclaim worldwide.",
  },
  {
    year: "2025",
    title: "New Horizons",
    description:
      "Expanding to three continents with flagship ateliers, while maintaining the intimate, bespoke experience that defines every Bana La Mode creation.",
  },
]

export function StorySection() {
  const [titleRef, titleRevealed] = useScrollReveal<HTMLDivElement>()
  const [imageRef, imageRevealed] = useScrollReveal<HTMLDivElement>()
  const [timelineRef, timelineRevealed] = useScrollReveal<HTMLDivElement>()

  return (
    <section id="story" className="relative overflow-hidden py-24 lg:py-32">
      <div className="noise-overlay absolute inset-0" />

      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-full w-px bg-border/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Title */}
        <div
          ref={titleRef}
          className="mb-20 text-center"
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
            OUR HERITAGE
          </span>
          <h2
            className="mb-4 text-4xl font-light tracking-[0.05em] text-foreground sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            The Bana La Mode Story
          </h2>
          <div className="mx-auto h-px w-16 bg-primary/40" />
        </div>

        {/* Feature Image */}
        <div
          ref={imageRef}
          className="relative mx-auto mb-24 aspect-[21/9] max-w-5xl overflow-hidden"
          style={{
            opacity: imageRevealed ? 1 : 0,
            transform: imageRevealed ? "scale(1)" : "scale(0.95)",
            transition: "all 1.2s ease",
          }}
        >
          <Image
            src="/images/atelier.jpg"
            alt="Bana La Mode atelier workshop"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p
              className="max-w-md text-center text-xl font-light italic leading-relaxed text-foreground/90 sm:text-2xl lg:text-3xl"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {'"Fashion is the armour to survive the reality of everyday life."'}
            </p>
          </div>
          {/* Corner accents */}
          <div className="absolute left-6 top-6 h-10 w-10 border-l border-t border-primary/30" />
          <div className="absolute bottom-6 right-6 h-10 w-10 border-b border-r border-primary/30" />
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {timelineEvents.map((event, i) => (
            <div
              key={event.year}
              className={`relative mb-16 flex flex-col last:mb-0 lg:flex-row lg:items-center ${
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
              style={{
                opacity: timelineRevealed ? 1 : 0,
                transform: timelineRevealed
                  ? "translateY(0)"
                  : "translateY(30px)",
                transition: `all 0.8s ease ${i * 0.15}s`,
              }}
            >
              {/* Content */}
              <div
                className={`flex-1 ${
                  i % 2 === 0
                    ? "lg:pr-16 lg:text-right"
                    : "lg:pl-16 lg:text-left"
                }`}
              >
                <span
                  className="text-5xl font-light text-primary/20 lg:text-7xl"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {event.year}
                </span>
                <h3
                  className="mt-2 text-2xl font-light text-foreground"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {event.title}
                </h3>
                <p
                  className="mt-3 max-w-md text-xs leading-relaxed tracking-wider text-foreground/50"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    marginLeft: i % 2 === 0 ? "auto" : undefined,
                  }}
                >
                  {event.description}
                </p>
              </div>

              {/* Center dot */}
              <div className="my-4 hidden flex-shrink-0 lg:my-0 lg:block">
                <div className="flex h-4 w-4 items-center justify-center rounded-full border border-primary/40">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                </div>
              </div>

              {/* Spacer */}
              <div className="hidden flex-1 lg:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
