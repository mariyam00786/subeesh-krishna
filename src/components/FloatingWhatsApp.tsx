"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function FloatingWhatsApp() {
  const whatsappUrl =
    PORTFOLIO_DATA.contact.whatsappUrl ||
    `https://wa.me/919656387487?text=Hi%20Subeesh,%20I'd%20like%20to%20discuss%20a%20project.`;

  return (
    <aside
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 pointer-events-auto"
      aria-label="Quick contact via WhatsApp"
    >
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        id="floating-whatsapp-btn"
        className="group relative flex items-center justify-center w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#25D366] text-white shadow-[0_6px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.65)] hover:bg-[#20ba59] transition-colors duration-300"
        aria-label="Chat with Subeesh Krishna on WhatsApp"
      >
        {/* Subtle continuous pulse wave ring */}
        <span
          className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none"
          aria-hidden="true"
        />

        {/* WhatsApp Vector Icon */}
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="currentColor"
          className="relative z-10 w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.201.3-.777.978-.953 1.178-.176.2-.351.226-.652.075s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.786-1.677-2.087-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.527-.075-.15-.678-1.631-.929-2.233-.244-.587-.492-.507-.678-.517-.175-.009-.376-.01-.577-.01s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511s1.079 2.912 1.23 3.113c.15.201 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.721.23 1.377.198 1.896.12.578-.088 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.125-.276-.201-.577-.351zM12.04 2c-5.523 0-10 4.477-10 10 0 1.83.493 3.547 1.353 5.025L2 22l5.127-1.344A9.957 9.957 0 0 0 12.04 22c5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.2a8.17 8.17 0 0 1-4.223-1.173l-.303-.18-3.136.823.837-3.058-.198-.315A8.172 8.172 0 0 1 3.84 12c0-4.52 3.68-8.2 8.2-8.2 4.52 0 8.2 3.68 8.2 8.2 0 4.52-3.68 8.2-8.2 8.2z" />
        </svg>

        {/* Desktop Tooltip Label */}
        <span
          className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-black/95 backdrop-blur-md text-white text-[0.75rem] font-medium tracking-wide uppercase whitespace-nowrap border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-xl hidden md:block"
          aria-hidden="true"
        >
          Chat on WhatsApp
        </span>
      </motion.a>
    </aside>
  );
}
