interface CounterProps {
  end: number;
  suffix?: string;
  className?: string;
}

export default function Counter({ end, suffix = "", className }: CounterProps) {
  return (
    <span className={className}>
      {end.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
