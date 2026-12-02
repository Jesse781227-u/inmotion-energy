"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { EnquiryProvider } from "@/components/providers/enquiry-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <EnquiryProvider>{children}</EnquiryProvider>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
