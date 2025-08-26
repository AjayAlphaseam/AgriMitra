import React from "react";
import { Button } from "../../../../components/ui/button";

export const VisionSection = () => {
  const navigationItems = [
    { label: "Home", href: "#" },
    { label: "Plant Encyclopedia", href: "#" },
    { label: "Plant Care Guide", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Newsletter", href: "#" },
  ];

  return (
    <footer className="flex flex-col items-start pt-6 pb-0 px-0 relative self-stretch w-full flex-[0_0_auto]">
      <div className="flex flex-col items-center justify-center gap-2.5 pt-0 pb-[54px] px-0 relative self-stretch w-full flex-[0_0_auto] border-b [border-bottom-style:solid] border-[#d9d9d9]">
        <div className="inline-flex flex-col justify-center gap-[42px] items-center relative flex-[0_0_auto]">
          <img
            className="relative w-[100px] h-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]"
            alt="Efd f fc"
            src="https://c.animaapp.com/mesh79mkoIBd4M/img/e783fd52-f562-4fc0-924d-907e24e4f2de-1-1.png"
          />

          <nav className="inline-flex items-start gap-[42px] relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            {navigationItems.map((item, index) => (
              <Button
                key={item.label}
                variant="ghost"
                className="inline-flex items-center justify-center gap-2.5 relative flex-[0_0_auto] h-auto p-0 hover:bg-transparent"
              >
                <span className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#2a2a2a] text-base tracking-[0] leading-[normal] hover:text-primary-color transition-colors">
                  {item.label}
                </span>
              </Button>
            ))}
          </nav>

          <img
            className="relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]"
            alt="Social media icons"
            src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-1000004559.svg"
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2.5 px-0 py-6 relative self-stretch w-full flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="relative w-[22px] h-[22px] rounded-[11px] border border-solid border-[#4a4a4a]">
          <div className="absolute w-3 -top-0.5 left-1 [font-family:'Inter',Helvetica] font-normal text-body-text text-base tracking-[0] leading-[23px] whitespace-nowrap">
            C
          </div>
        </div>

        <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-body-text text-base tracking-[0] leading-[normal]">
          AgriMitra 2025
        </div>
      </div>
    </footer>
  );
};
