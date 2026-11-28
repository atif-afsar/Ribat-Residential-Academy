import React from 'react';

/** WhatsApp glyph (speech bubble + handset), drawn to stay crisp at any size. */
export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className={className} shapeRendering="geometricPrecision">
    <path
      d="M16 3.2C8.9 3.2 3.2 8.8 3.2 15.8c0 2.4.7 4.8 2 6.8L3.4 28.8l6.4-1.7c1.9 1 4 1.5 6.2 1.5 7.1 0 12.8-5.7 12.8-12.8S23.1 3.2 16 3.2z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path
      fill="currentColor"
      d="M11.7 9.6c-.3-.6-.6-.6-.9-.6h-.8c-.3 0-.7.1-1.1.5-.4.4-1.4 1.4-1.4 3.3s1.4 3.8 1.6 4.1c.2.3 2.7 4.3 6.7 5.9 3.3 1.3 4 1 4.7.9.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.2-.4-.3-.8-.5l-2.6-1.3c-.3-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1-.4-.2-1.7-.6-3.2-2-1.2-1.1-2-2.4-2.2-2.8-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7l-1.1-2.6z"
    />
  </svg>
);
