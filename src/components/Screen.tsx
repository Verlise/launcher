import type { ReactNode } from "react"

type ScreenProps = {
  eyebrow: string
  title: string
  subtitle: string
  children: ReactNode
}

export const Screen = ({ eyebrow, title, subtitle, children }: ScreenProps) => {
  return (
    <section className="flex min-h-0 flex-1 flex-col gap-5 overflow-auto p-6">
      <header>
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--vl-muted)]">
          {eyebrow}
        </p>
        <h1 className="mt-1 text-[28px] leading-[34px] font-bold tracking-[-0.02em] text-[var(--vl-text)]">
          {title}
        </h1>
        <p className="mt-1 text-[14px] leading-5 text-[var(--vl-muted)]">{subtitle}</p>
      </header>
      {children}
    </section>
  )
}

type CardProps = {
  children: ReactNode
  className?: string
}

export const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`rounded-[16px] border border-[var(--vl-border)] bg-[var(--vl-card)] p-5 ${className}`}
    >
      {children}
    </div>
  )
}
