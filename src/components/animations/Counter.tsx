"use client";

interface CounterProps {
  end: number;
  suffix?: string;
  className?: string;
}

export default function Counter({ end, suffix = "", className }: CounterProps) {
  return (
    <span className={className}>
      {end.toLocaleString()}
      {suffix}
    </span>
  );
}

export function RevealText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  align = "center",
}: {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mb-10 md:mb-16 ${align === "center" ? "mx-auto max-w-3xl px-1 text-center" : "max-w-2xl"}`}
    >
      {subtitle && (
        <p className="mb-3 text-[10px] font-medium tracking-[0.2em] text-gold uppercase sm:mb-4 sm:text-xs sm:tracking-[0.3em]">
          {subtitle}
        </p>
      )}
      <h2 className="font-serif text-3xl leading-tight text-balance text-white sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-soft-gray/70 sm:mt-6 sm:text-lg">
          {description}
        </p>
      )}
      <div
        className={`mt-6 h-[1px] w-16 gold-gradient sm:mt-8 sm:w-24 ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
