import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const GallerySection = () => {
  return (
    <section className="flex items-center justify-center gap-[54px] pl-[111px] pr-[123px] py-[76px] relative self-stretch w-full flex-[0_0_auto]">
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
        <img
          className="relative w-[278px] h-[304px]"
          alt="Chatgpt image jun"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/chatgpt-image-jun-17--2025--11-02-36-pm-1.png"
        />
      </div>

      <div className="flex flex-col items-start justify-between relative flex-1 self-stretch grow translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col items-start gap-[18px] relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-transparent text-[32px] tracking-[0] leading-[normal]">
              <span className="font-semibold text-[#2a2a2a]">What is </span>
              <span className="font-semibold text-[#46aa48]">AgriMitra?</span>
            </h2>
          </div>

          <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-body-text text-lg leading-[18px]">
            <span className="text-[#4a4a4a] tracking-[0.06px] leading-[27px]">
              AgriMitra is an AI-powered digital platform built to support
              India&apos;s hardworking farmers. From diagnosing crop issues in
              seconds to connecting with agricultural experts, checking mandi
              prices, and accessing farm input products — all in local languages
              — we bring tech right to the field{"  "}
            </span>
            <span className="text-[#0b71de] tracking-[0.06px] leading-[27px]">
              Reed More....
            </span>
          </p>
        </div>

        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <Button className="inline-flex items-center justify-center gap-2.5 px-6 py-4 relative flex-[0_0_auto] bg-[#46aa48] rounded-xl h-auto hover:bg-[#3d9440] transition-colors">
            <span className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-sm text-center tracking-[0] leading-6 whitespace-nowrap">
              Read More
            </span>
            <ChevronRightIcon className="relative w-2 h-3 text-white" />
          </Button>
        </div>
      </div>
    </section>
  );
};
