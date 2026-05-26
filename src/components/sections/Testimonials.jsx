import React from 'react';
import { TESTIMONIALS } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="resources"
      className="
        bg-[#f7f9fb] dark:bg-[#0f1512]
        py-xl px-gutter
      "
    >
      <div className="max-w-container-max mx-auto text-center space-y-xs mb-lg">
        <h2
          className="
            text-headline-md
            text-on-surface dark:text-[#dfe4e0]
          "
        >
          Voices of Confidence
        </h2>
        <p
          className="
            text-body-md
            text-secondary dark:text-[#bec6e0]
          "
        >
          A quiet history of success with industry leaders and private clients.
        </p>
      </div>

      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-md">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.name}
            className="
              bg-white dark:bg-[#1b2220]
              p-lg rounded-xl
              border border-[#bccac0]/20 dark:border-[#3f4d44]/40
              shadow-card dark:shadow-dark-card
              flex flex-col justify-between
            "
          >
            <div>
              <span
                className="
                  block text-[48px] leading-none font-serif mb-xs
                  text-primary/20 dark:text-[#68dba9]/20
                "
                aria-hidden="true"
              >
                "
              </span>
              <blockquote
                className="
                  text-body-lg italic
                  text-on-surface dark:text-[#dfe4e0]
                  mb-lg
                "
              >
                {t.quote}
              </blockquote>
            </div>

            <footer>
              <p
                className="
                  text-label-md font-bold
                  text-on-surface dark:text-[#dfe4e0]
                "
              >
                {t.name}
              </p>
              <p
                className="
                  text-label-sm
                  text-secondary dark:text-[#bec6e0]
                "
              >
                {t.role}
              </p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
