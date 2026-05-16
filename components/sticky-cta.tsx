"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Show after scrolling past hero (~600px), hide near the very bottom (final CTA)
      setShow(y > 600 && y < max - 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 md:hidden transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="bg-cream/95 backdrop-blur-md border-t border-espresso/10 px-5 py-3">
        <Link
          href="#request"
          className="block w-full text-center bg-gold text-cream rounded-full py-3.5 text-xs font-medium uppercase tracking-[0.22em]"
        >
          Request Your Seat
        </Link>
      </div>
    </div>
  );
}
