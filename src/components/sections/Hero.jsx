import React from 'react';
import { HERO_IMAGE } from '../../data/images';

export default function Hero() {
  return (
    <section
      className="
        relative w-full overflow-hidden
        pt-xl pb-xl md:py-[120px]
        px-gutter max-w-container-max mx-auto
        flex flex-col md:flex-row items-center gap-lg
      "
    >
      <div className="flex-1 space-y-md z-10">
        <div
          className="
            inline-flex items-center gap-xs px-3 py-1
            bg-primary/10 dark:bg-[#68dba9]/10
            text-primary dark:text-[#68dba9]
            rounded-full text-label-sm font-semibold
          "
        >
          <span className="w-1.5 h-1.5 bg-primary dark:bg-[#68dba9] rounded-full" />
          Institutional Grade Financial Services
        </div>

        <h1
          className="
            text-display-lg-mobile md:text-display-lg
            max-w-[600px]
            text-on-background dark:text-[#dfe4e0]
          "
        >
          Financial Excellence, Clarified.
        </h1>

        <p
          className="
            text-body-lg max-w-[540px]
            text-secondary dark:text-[#bec6e0]
          "
        >
          Empowering individuals and enterprises with precision-led loan
          processing, rigorous bank-grade auditing, and strategic CIBIL health
          restoration. We bring clarity to complex financial structures.
        </p>

        <div className="pt-sm flex flex-wrap gap-md">
          <a
            href="#contact"
            className="
              bg-primary dark:bg-[#68dba9]
              text-on-primary dark:text-[#00382a]
              px-lg py-3 rounded-lg
              text-label-md font-medium
              inline-flex items-center gap-xs
              hover:opacity-90 transition-all
            "
          >
            Consult Our Experts
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>

          <a
            href="#about"
            className="
              border border-outline dark:border-[#869990]
              text-on-surface dark:text-[#dfe4e0]
              px-lg py-3 rounded-lg
              text-label-md font-medium
              hover:bg-[#eceef0] dark:hover:bg-[#262d2a]
              transition-colors
            "
          >
            View Our Methodology
          </a>
        </div>
      </div>

      <div className="flex-1 relative w-full h-[400px] md:h-[520px] rounded-xl overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Corporate architecture"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 dark:from-[#68dba9]/5 to-transparent" />
      </div>
    </section>
  );
}
