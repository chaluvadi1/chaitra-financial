import logoSrc from '../../images/ChaitraLogo.png';

const HEIGHT = {
  sm: 'h-10',   /* 32px – compact */
  md: 'h-12',  /* 40px – navbar */
  lg: 'h-16',  /* 56px – footer */
};

/**
 * Chaitra Financial Solutions brand mark.
 * Logo is vertically stacked; constrain height and preserve aspect ratio.
 */
export default function Logo({ size = 'md', className = '', decorative = false }) {
  return (
    <img
      src={logoSrc}
      alt={decorative ? '' : 'Chaitra Financial Services'}
      width={160}
      height={48}
      aria-hidden={decorative}
      className={`w-auto object-contain object-left ${HEIGHT[size]} ${className}`}
      decoding="async"
    />
  );
}
