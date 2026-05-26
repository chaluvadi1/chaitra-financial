import React from 'react';

export default function CTA() {
  return (
    <section id="contact" className="py-xl px-gutter">
      <div
        className="
          max-w-container-max mx-auto
          bg-primary dark:bg-[#005139]
          rounded-2xl p-lg md:p-[80px]
          text-center text-on-primary dark:text-[#85f8c4]
          relative overflow-hidden
        "
      >
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-fixed opacity-10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary-fixed opacity-10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 space-y-md">
          <h2
            className="
              text-display-lg-mobile md:text-display-lg
              text-on-primary dark:text-[#85f8c4]
            "
          >
            Walk into our office or call us today
          </h2>

          <p
            className="
              text-body-lg opacity-80 max-w-[700px] mx-auto
              text-on-primary dark:text-[#85f8c4]
            "
          >
            Chaitra Financial Solutions, No. 4 , Srilekha Buildings, Opp.  P R Guest House, 3rd Lane Santhapet, Ongole - 523001
          </p>

          <div className="pt-md flex flex-col md:flex-row justify-center gap-md">
            <a href="tel:+919069972999" className="text-on-primary dark:text-[#85f8c4]"><b>Phone: 9069972999</b> </a>
            {/* <button
              type="button"
              className="
                bg-on-primary dark:bg-[#68dba9]
                text-primary dark:text-[#00382a]
                px-lg py-4 rounded-lg
                text-label-md font-bold
                hover:opacity-90 transition-colors
              "
            >
              Request a Consultation
            </button>

            <button
              type="button"
              className="
                border border-on-primary dark:border-[#68dba9]
                text-on-primary dark:text-[#68dba9]
                px-lg py-4 rounded-lg
                text-label-md font-medium
                hover:bg-white/10 transition-colors
              "
            >
              Download Brochure
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
