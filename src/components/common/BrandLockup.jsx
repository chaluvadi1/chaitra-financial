import Logo from './Logo';

export const BRAND_NAME = 'Chaitra Financial Services';

const brandTextClass =
  'text-headline-sm font-bold tracking-tight text-primary dark:text-[#68dba9]';

/**
 * Logo mark + wordmark side by side (original nav/footer typography).
 */
export default function BrandLockup({ logoSize = 'sm', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-sm ${className}`}>
      <Logo
        size={logoSize}
        className="shrink-0 max-w-[52px] sm:max-w-[60px]"
        decorative
      />
      <span className={brandTextClass}>{BRAND_NAME}</span>
    </span>
  );
}
