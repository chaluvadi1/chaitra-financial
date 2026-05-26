import React from 'react';
import { FOOTER_COLUMNS } from '../../data/footer';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer
      className="
        bg-[#f2f4f6] dark:bg-[#171d1a]
        border-t border-[#bccac0] dark:border-[#3f4d44]
      "
    >
      <div
        className="
          w-full py-lg px-gutter max-w-container-max mx-auto
          grid grid-cols-1 md:grid-cols-4 gap-md
        "
      >
        <div className="space-y-md col-span-1">
          <a href="#" className="inline-block no-underline" aria-label="Chaitra Financial Solutions – home">
            <Logo size="lg" className="max-w-[220px]" />
          </a>
          <p
            className="
              text-body-md
              text-secondary dark:text-[#bec6e0]
            "
          >
            The benchmark for precision in corporate and individual financial
            advisory.
          </p>
          <div className="flex gap-sm">
            {['public', 'mail', 'apartment'].map((icon) => (
              <span
                key={icon}
                role="img"
                aria-hidden="true"
                className="
                  material-symbols-outlined cursor-pointer
                  text-secondary dark:text-[#bec6e0]
                  hover:text-primary dark:hover:text-[#68dba9]
                  transition-colors
                "
              >
                {icon}
              </span>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.heading} className="space-y-sm">
            <p
              className="
                text-label-md font-bold uppercase tracking-wider
                text-on-surface dark:text-[#dfe4e0]
              "
            >
              {col.heading}
            </p>
            <ul className="space-y-xs">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="
                      text-body-md
                      text-secondary dark:text-[#bec6e0]
                      hover:text-primary dark:hover:text-[#68dba9]
                      transition-colors
                    "
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="
          max-w-container-max mx-auto px-gutter py-md
          border-t border-[#bccac0]/30 dark:border-[#3f4d44]/40
          text-center md:text-left
        "
      >
        <p
          className="
            text-label-sm
            text-secondary dark:text-[#bec6e0]
          "
        >
          © {new Date().getFullYear()} Chaitra Financial Solutions. All rights
          reserved. Regulatory Member: SEBI / CIBIL Authorized Partner.
        </p>
      </div>
    </footer>
  );
}
