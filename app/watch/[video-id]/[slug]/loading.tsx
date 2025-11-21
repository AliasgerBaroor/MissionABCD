"use client";

import OverlaySpinner from "@/components/layout/spinner/OverlaySpinner";

export default function Loading() {
  return <OverlaySpinner open={true} label="Loading video..." />;
}
