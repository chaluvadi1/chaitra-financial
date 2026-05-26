import React from 'react';
import { SERVICES } from '../../data/services';

export default function Services() {
  return (
    <section
      id="services"
      className="
        bg-[#f2f4f6] dark:bg-[#171d1a]
        py-xl px-gutter
      "
    >
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-lg gap-md">
          <div className="space-y-xs">
            <h2
              className="
                text-headline-md
                text-on-surface dark:text-[#dfe4e0]
              "
            >
              Our Core Disciplines
            </h2>
            <p
              className="
                text-body-md max-w-[600px]
                text-secondary dark:text-[#bec6e0]
              "
            >
              Tailored financial instruments and advisory services designed for
              clarity and compliance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
          {SERVICES.map((svc) => (
            <div
              key={svc.title}
              className="
                group
                bg-white dark:bg-[#1b2220]
                p-md rounded-xl
                border border-[#bccac0]/30 dark:border-[#3f4d44]/40
                hover:border-primary/40 dark:hover:border-[#68dba9]/40
                hover:shadow-card-hover dark:hover:shadow-dark-card-hover
                transition-all duration-300
              "
            >
              <div
                className="
                  w-12 h-12 rounded-lg mb-md
                  flex items-center justify-center
                  bg-primary/5 dark:bg-[#68dba9]/10
                  text-primary dark:text-[#68dba9]
                  group-hover:bg-primary dark:group-hover:bg-[#68dba9]
                  group-hover:text-on-primary dark:group-hover:text-[#00382a]
                  transition-colors
                "
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {svc.icon}
                </span>
              </div>

              <h3
                className="
                  text-headline-sm mb-xs
                  text-on-surface dark:text-[#dfe4e0]
                "
              >
                {svc.title}
              </h3>
              <p
                className="
                  text-body-md
                  text-secondary dark:text-[#bec6e0]
                "
              >
                {svc.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
