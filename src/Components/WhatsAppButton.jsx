import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "93744841313";

  const message = encodeURIComponent(
    "Hello DAFA, I would like to get more information.",
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact DAFA on WhatsApp"
      title="Contact DAFA on WhatsApp"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.94 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      className="group fixed bottom-6 right-6 z-[9000] flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#2BE477] to-[#16A34A] text-white shadow-[0_8px_30px_rgba(22,163,74,0.35)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(22,163,74,0.5)]"
    >
      {/* WHATSAPP ICON */}
      <FaWhatsapp
        size={35}
        className="relative z-10 transition-transform duration-300 group-hover:rotate-[-8deg]"
      />

      {/* SOFT PULSE */}
      <span className="absolute inset-0 rounded-full border border-[#25D366]/60 animate-ping opacity-20 pointer-events-none" />

      {/* TOOLTIP */}
      <span className="pointer-events-none absolute right-[76px] whitespace-nowrap rounded-lg bg-[#0B3028] px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
        Chat with DAFA
      </span>
    </motion.a>
  );
}
