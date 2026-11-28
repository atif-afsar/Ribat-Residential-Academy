import React, { useState } from 'react';

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  /** Load immediately (above-the-fold images). */
  eager?: boolean;
};

/** Small variant used on phones: "/images/x.webp" → "/images/x-800.webp". */
export const smallSrc = (src: string) => src.replace(/\.webp$/, '-800.webp');

/**
 * Lazy, async-decoded responsive image. Phones get the 800px file,
 * larger screens the 1600px one. Missing files fade out instead of
 * showing a broken-image icon.
 */
export const Img: React.FC<ImgProps> = ({ src, eager, sizes, className = '', alt = '', ...rest }) => {
  const [broken, setBroken] = useState(false);
  const responsive = src.endsWith('.webp');
  return (
    <img
      src={src}
      srcSet={responsive ? `${smallSrc(src)} 800w, ${src} 1600w` : undefined}
      sizes={responsive ? sizes ?? '(max-width: 768px) 100vw, 50vw' : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      draggable={false}
      onError={() => setBroken(true)}
      className={`${className} ${broken ? 'opacity-0' : ''}`}
      {...rest}
    />
  );
};
