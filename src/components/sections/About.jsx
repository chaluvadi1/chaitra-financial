import React from 'react';
import { DIFFERENTIATORS, ABOUT_IMAGE } from '../../data/about';

export default function About() {
  return (
    <section
      id="about"
      className="py-xl px-gutter max-w-container-max mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-center">
        <div className="lg:col-span-5 relative">
          <img
            src={ABOUT_IMAGE}
            alt="Financial analysis"
            className="w-full aspect-[4/5] object-cover rounded-xl shadow-2xl"
            loading="lazy"
          />
          <div
            className="
              absolute -bottom-6 -right-6
              bg-primary dark:bg-[#68dba9]
              p-md rounded-xl
              text-on-primary dark:text-[#00382a]
              shadow-xl hidden md:block
            "
          >
            <p className="text-display-lg leading-none font-bold">15+</p>
            <p className="text-label-md uppercase tracking-widest opacity-90">
              Years of Trust
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-lg space-y-md">
          <h2
            className="
              text-headline-md
              text-on-surface dark:text-[#dfe4e0]
              border-l-4 border-primary dark:border-[#68dba9]
              pl-md
            "
          >
            The Chaitra Difference
          </h2>

          <p
            className="
              text-body-lg font-semibold
              text-on-surface dark:text-[#dfe4e0]
            "
          >
            Regulatory expertise meets seamless documentation support.
          </p>

          <div className="space-y-sm text-secondary dark:text-[#bec6e0]">
            <p className="text-body-md">
              At Chaitra Financial Solutions, we recognize that the path to capital is
              often obscured by complex regulatory frameworks. Our approach is
              architectural—we do not just apply for loans; we build the entire
              financial profile of our clients to meet the most stringent
              institutional criteria.
            </p>
            <p className="text-body-md">
              By leveraging our deep-rooted relationships with banking
              institutions and our internal expertise in SEBI and CIBIL
              regulations, we provide a frictionless experience that standard
              brokers cannot replicate. From the first document scan to the
              final disbursement, our team acts as your dedicated financial
              navigators.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-sm pt-sm">
            {DIFFERENTIATORS.map((item) => (
              <li
                key={item}
                className="
                  flex items-center gap-xs
                  text-label-md font-medium
                  text-on-surface dark:text-[#dfe4e0]
                "
              >
                <span
                  className="
                    material-symbols-outlined text-[20px]
                    text-primary dark:text-[#68dba9]
                  "
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
