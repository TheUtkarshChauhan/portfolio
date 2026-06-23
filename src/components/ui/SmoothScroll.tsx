"use client";

import { ReactNode } from "react";
import { useLenis } from "@/hooks/useLenis";

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  useLenis();
  return <>{children}</>;
};
