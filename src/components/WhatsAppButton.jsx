import React from 'react';
import { motion } from 'framer-motion';
import { BRAND } from '../config/brand';

/**
 * Floating WhatsApp button for direct customer inquiries.
 */
export default function WhatsAppButton() {
  const message = encodeURIComponent(
    `Hello ${BRAND.name}, I would like to inquire about your jewelry.`
  );
  const whatsappUrl = `https://wa.me/${BRAND.contact.whatsapp}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-[76px] right-6 sm:bottom-[84px] sm:right-8 z-40 w-12 h-12 rounded-full bg-forest/95 backdrop-blur-sm border border-gold/50 text-champagne flex items-center justify-center shadow-soft hover:bg-gold hover:text-ink hover:border-gold transition-colors"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.651 1.783 6.675L2.55 29.45l6.942-1.821a13.28 13.28 0 0 0 6.512 1.709h.006c7.363 0 13.337-5.973 13.337-13.334 0-3.562-1.387-6.912-3.906-9.431a13.25 13.25 0 0 0-9.437-3.906zm7.768 18.887c-.325.915-1.908 1.751-2.642 1.86-.674.101-1.528.144-2.467-.155-.569-.181-1.3-.422-2.238-.827-3.937-1.7-6.507-5.661-6.704-5.924-.196-.262-1.6-2.129-1.6-4.062 0-1.933 1.012-2.884 1.371-3.277.359-.393.784-.492 1.045-.492.262 0 .523.003.752.014.241.012.564-.092.883.673.326.784 1.11 2.711 1.208 2.908.098.197.163.426.033.688-.131.262-.197.426-.393.655-.197.23-.414.513-.59.689-.197.196-.402.409-.172.802.229.393 1.019 1.681 2.188 2.724 1.503 1.341 2.771 1.756 3.163 1.953.393.196.622.164.851-.099.229-.262.981-1.145 1.243-1.538.262-.393.523-.328.883-.197.359.131 2.288 1.079 2.681 1.275.393.197.654.295.752.459.098.164.098.949-.227 1.864z" />
      </svg>
    </motion.a>
  );
}
