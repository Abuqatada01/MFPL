"use client";

import Link from "next/link";
import { WhatsappLogoIcon } from "@phosphor-icons/react";
import { WHATSAPP_URL } from "@/config/whatsapp";

export default function WhatsAppButton() {
  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.5)] hover:-translate-y-0.5 transition-all duration-300"
    >
      <WhatsappLogoIcon weight="fill" size={22} className="shrink-0" />
      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap leading-none">
        Chat with us
      </span>
    </Link>
  );
}
