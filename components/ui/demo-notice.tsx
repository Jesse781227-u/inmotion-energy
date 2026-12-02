import { cn } from "@/lib/utils";

export function DemoNotice({
  children,
  tone = "dark",
  className,
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-2xl text-sm leading-relaxed",
        tone === "dark" ? "text-bone/60" : "text-charcoal/70",
        className,
      )}
    >
      {children}
    </p>
  );
}
