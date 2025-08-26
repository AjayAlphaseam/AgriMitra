import React from "react";
import { Button } from "../../../../components/ui/button";

export const MissionSection = () => {
  return (
    <section className="flex flex-col items-end justify-center gap-[54px] px-[100px] py-[76px] relative w-full bg-[#deffdf36]">
      <div className="flex w-full max-w-[606px] items-start justify-center gap-[54px] relative">
        <div className="flex flex-col items-start gap-8 relative flex-1 self-stretch">
          <div className="flex flex-col items-start gap-2 relative self-stretch w-full">
            <div className="flex flex-col items-start gap-[18px] relative self-stretch w-full">
              <h2 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] relative w-full max-w-[449px] mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#2a2a2a] text-[32px] tracking-[0] leading-[normal]">
                Instantly identify plants with a snap
              </h2>
            </div>

            <p className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-gray-color text-lg tracking-[0] leading-[23px]">
              Snap a photo for instant plant ID, gaining quick insights on
              disease prevention, treatment, toxicity, care, uses, and
              symbolism, etc.
            </p>
          </div>

          <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] inline-flex items-start gap-6 relative">
            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <img
                className="relative w-[174px] h-[52px] object-cover"
                alt="Google play store"
                src="https://c.animaapp.com/mesh79mkoIBd4M/img/google-play-store-badge-en-svg-1.png"
              />
            </Button>

            <Button variant="ghost" className="h-auto p-0 hover:bg-transparent">
              <img
                className="relative w-44 h-[52px] object-cover"
                alt="Download on the app"
                src="https://c.animaapp.com/mesh79mkoIBd4M/img/download-on-the-app-store-apple-logo-black-and-white-1.png"
              />
            </Button>
          </div>
        </div>
      </div>

      <img
        className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms] absolute w-[275px] h-[429px] top-[-43px] left-[291px]"
        alt="Plant identification app interface"
        src="https://c.animaapp.com/mesh79mkoIBd4M/img/image-16.png"
      />
    </section>
  );
};
