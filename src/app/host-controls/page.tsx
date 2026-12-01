"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function HostControlsRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const qs = searchParams.toString();
    router.replace("/rules" + (qs ? "?" + qs : ""));
  }, [router, searchParams]);

  return <div className="min-h-screen bg-[#121414]" />;
}

export default function HostControlsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <HostControlsRedirect />
    </Suspense>
  );
}
