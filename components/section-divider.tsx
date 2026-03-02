"use client"

import { useScrollReveal } from "@/hooks/use-scroll-animations"

interface SectionDividerProps {
  text?: string
}

export function SectionDivider({ text }: SectionDividerProps) {
  const [ref, revealed] = useScrollReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className="flex items-center justify-center py-12 lg:py-16"
      style={{
        opacity: revealed ? 1 : 0,
        transition: "opacity 1s ease",
      }}
    >
      <div className="flex items-center gap-6">
        <span className="h-px w-12 bg-primary/20 lg:w-20" />
        <div className="h-1.5 w-1.5 rotate-45 border border-primary/30" />
        {text && (
          <span
            className="text-[9px] tracking-[0.5em] text-primary/40"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            {text}
          </span>
        )}
        <div className="h-1.5 w-1.5 rotate-45 border border-primary/30" />
        <span className="h-px w-12 bg-primary/20 lg:w-20" />
      </div>
    </div>
  )
}
