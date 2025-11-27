"use client";

import { X } from "lucide-react";
import { useState } from "react";

export default function DiscountTopbar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-card text-white py-2 px-4 relative">
      <div className="container mx-auto flex items-center justify-center text-center">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="animate-pulse">🎉</span>
          <span>
            <strong>Limited Time Offer:</strong> Get 50% off your first month with code{" "}
            <span className="bg-white/20 px-2 py-1 rounded font-bold">PODCAST50</span>
          </span>
          <span className="animate-pulse">🎉</span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white/20 rounded-full p-1 transition-colors"
          aria-label="Close discount banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
