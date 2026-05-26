import logoSrc from '../../images/ChaitraLogo.png';

const HEIGHT = {
  sm: 'h-8',   /* 32px – compact */
  md: 'h-10',  /* 40px – navbar */
  lg: 'h-14',  /* 56px – footer */
};

/**
 * Chaitra Financial Solutions brand mark.
 * Logo is vertically stacked; constrain height and preserve aspect ratio.
 */
export default function Logo({ size = 'md', className = '' }) {
  return (
    <img
      src={logoSrc}
      alt="Chaitra Financial Solutions"
      width={160}
      height={48}
      className={`w-auto max-w-[200px] object-contain object-left ${HEIGHT[size]} ${className}`}
      decoding="async"
    />
  );
}
