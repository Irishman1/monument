"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries/ru";
import QuickOrderModal from "./QuickOrderModal";

export default function ConfiguratorOrderCta({ dict }: { dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="btn btn-primary">
        <Phone size={16} />
        {dict.checkout.quickTitle}
      </button>
      <QuickOrderModal dict={dict} open={open} onClose={() => setOpen(false)} source="configurator" />
    </>
  );
}
