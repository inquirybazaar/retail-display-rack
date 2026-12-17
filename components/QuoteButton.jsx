"use client";

import { useCallback, useState } from "react";
import QuoteModal from "@/components/QuoteModal";

// A button that opens the quote popup. The modal mounts on first click only.
export default function QuoteButton({ children = "Get a Quote", className = "btn-orange", product }) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setUsed(true);
          setOpen(true);
        }}
        className={className}
      >
        {children}
      </button>
      {used && <QuoteModal open={open} onClose={close} product={product} />}
    </>
  );
}
