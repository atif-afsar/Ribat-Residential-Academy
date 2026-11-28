import React from 'react';
import { motion, type Variants } from 'motion/react';
import { useIntroReady } from '../../lib/loader';

export type Segment = string | { text: string; className?: string };

interface RevealTextProps {
  /** Segments; use "\n" inside text for a hard line break. */
  segments: Segment[];
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

const word: Variants = {
  hidden: { opacity: 0.08, filter: 'blur(12px)', y: '0.28em' },
  show: {
    opacity: 1,
    filter: 'blur(0px)',
    y: '0em',
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
    transitionEnd: { filter: 'none' },
  },
};

/**
 * Word-by-word blur + fade reveal — the signature heading animation
 * from the reference (words resolve from a grey blur into sharp ink).
 */
export const RevealText: React.FC<RevealTextProps> = ({
  segments,
  as = 'h2',
  className,
  delay = 0,
  stagger = 0.07,
  immediate = false,
}) => {
  const Tag = motion[as];
  const introReady = useIntroReady();

  const tokens: React.ReactNode[] = [];
  let key = 0;
  segments.forEach((seg) => {
    const text = typeof seg === 'string' ? seg : seg.text;
    const cls = typeof seg === 'string' ? undefined : seg.className;
    text.split(/(\n)/).forEach((part) => {
      if (part === '\n') {
        tokens.push(<br key={`br-${key++}`} />);
        return;
      }
      part
        .split(' ')
        .filter(Boolean)
        .forEach((w) => {
          tokens.push(
            <motion.span
              key={`w-${key++}`}
              variants={word}
              className={`inline-block ${cls ?? ''}`}
            >
              {w}
            </motion.span>,
            ' '
          );
        });
    });
  });

  const viewProps = immediate
    ? { animate: introReady ? ('show' as const) : ('hidden' as const) }
    : { whileInView: 'show' as const, viewport: { once: true, amount: 0.6 } };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...viewProps}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {tokens}
    </Tag>
  );
};
