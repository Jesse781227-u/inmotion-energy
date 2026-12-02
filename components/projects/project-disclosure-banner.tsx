import { projectDisclosure } from "@/lib/data/company";
import { DemoNotice } from "@/components/ui/demo-notice";

export function ProjectDisclosureBanner({ className }: { className?: string }) {
  return <DemoNotice className={className}>{projectDisclosure}</DemoNotice>;
}
