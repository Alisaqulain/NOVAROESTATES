"use client";

import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/providers/SmoothScroll";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});

export default function ClientProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      {children}
    </SmoothScroll>
  );
}
