import React from 'react';

/**
 * 4-pointed diamond star motif matching the maroon star inside the Ribat crest.
 */
export const RibatStar: React.FC<{ className?: string }> = ({
  className = 'w-3.5 h-3.5 text-ribat-maroon',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 1C13.2 7.2 16.8 10.8 23 12C16.8 13.2 13.2 16.8 12 23C10.8 16.8 7.2 13.2 1 12C7.2 10.8 10.8 7.2 12 1Z" />
  </svg>
);

/**
 * Crisp vector crest inspired directly by the Ribat Residential Academy logo.
 */
export const RibatArchMark: React.FC<{
  className?: string;
  variant?: 'default' | 'light';
}> = ({ className = 'w-10 h-10', variant = 'default' }) => {
  const archColor = variant === 'light' ? '#FEFDF9' : '#0B3D2A';
  const accentColor = variant === 'light' ? '#E8C98F' : '#8E1B1D';
  const innerBg = variant === 'light' ? '#0B3D2A' : '#FEFDF9';

  return (
    <svg
      viewBox="0 0 80 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      shapeRendering="geometricPrecision"
      className={className}
    >
      <path
        d="M14 62V35C14 21 25 14 40 5C55 14 66 21 66 35V62"
        stroke={archColor}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 14.5C40.9 18.8 43.2 21.1 47.5 22C43.2 22.9 40.9 25.2 40 29.5C39.1 25.2 36.8 22.9 32.5 22C36.8 21.1 39.1 18.8 40 14.5Z"
        fill={accentColor}
      />
      <path
        d="M29 33H43.5C49.5 33 53 36.4 53 41.2C53 45.2 50.2 48.2 45.8 49.1L54 59H47.6L40.3 49.6H35.5V59H29.8V35.5L29 33Z"
        fill={archColor}
      />
      <path
        d="M35.5 37.8V45.2H42.6C45.7 45.2 47.3 43.7 47.3 41.5C47.3 39.2 45.7 37.8 42.6 37.8H35.5Z"
        fill={innerBg}
      />
      <path
        d="M11 69.5C22 65.5 32 66.5 39.5 74.5C31 70 21 69.5 9.5 73.5L11 69.5Z"
        fill={accentColor}
      />
      <path
        d="M69 69.5C58 65.5 48 66.5 40.5 74.5C49 70 59 69.5 70.5 73.5L69 69.5Z"
        fill={accentColor}
      />
      <path
        d="M13 64.5C23 61.2 32.5 62.5 39.5 69.8C32 65.2 22.5 64.5 11.5 68L13 64.5Z"
        fill={accentColor}
      />
      <path
        d="M67 64.5C57 61.2 47.5 62.5 40.5 69.8C48 65.2 57.5 64.5 68.5 68L67 64.5Z"
        fill={accentColor}
      />
    </svg>
  );
};

/**
 * Circular heritage seal used in the dark Hero section (matching the reference's central emblem).
 */
export const HeroCrestBadge: React.FC = () => (
  <div className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full border border-ribat-ivory/40 bg-ribat-green-dark/65 p-2.5 shadow-lg backdrop-blur-sm">
    <RibatArchMark variant="light" className="h-12 w-12" />
  </div>
);

/**
 * Hand-drawn curved arrow SVG pointing from the "Our Programs" intro down-right toward the angled pill CTA.
 */
export const CurvedPointerArrow: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20 text-ribat-green/45',
}) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M14 14C34 14 62 24 68 54C72 74 56 84 48 76C41 69 49 58 62 64C76 70 86 82 93 96"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M84 91L94 97L96 86"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
