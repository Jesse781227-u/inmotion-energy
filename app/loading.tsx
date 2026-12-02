import { LogoMark } from "@/components/ui/logo";

export default function Loading() {
  return (
    <div className="flex min-h-[70svh] flex-col items-center justify-center gap-5 bg-ink">
      <LogoMark className="h-10 w-10 animate-pulse" />
    </div>
  );
}
