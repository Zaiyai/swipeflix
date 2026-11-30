"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function MatchRedirect() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const qs = searchParams.toString();
    router.replace("/results" + (qs ? "?" + qs : ""));
  }, [router, searchParams]);

  return <div className="min-h-screen bg-[#121414]" />;
}

export default function MatchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <MatchRedirect />
    </Suspense>
  );
}
