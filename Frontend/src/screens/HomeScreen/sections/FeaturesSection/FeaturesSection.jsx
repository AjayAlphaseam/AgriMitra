import React from "react";

export const FeaturesSection = () => {
  return (
    <section className="flex flex-col items-center justify-center gap-[42px] px-[100px] py-[76px] relative w-full">
      <header className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-primary-text text-[32px] tracking-[0] leading-[normal]">
        <span className="font-semibold text-[#2a2a2a]">Mission and </span>
        <span className="font-semibold text-[#3d8b44]">Vision</span>
      </header>

      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] flex items-center justify-center gap-12 relative w-full">
        <div className="flex flex-col items-end gap-[18px] relative flex-1">
          <div className="inline-flex items-center gap-[5px] relative">
            <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-primary-text text-[32px] tracking-[0.64px] leading-10 whitespace-nowrap">
              <span className="font-semibold text-[#2a2a2a] tracking-[0.20px]">
                Our{" "}
              </span>
              <span className="font-semibold text-[#2a2a2a] text-[28px] tracking-[0.16px]">
                Mission
              </span>
            </div>
            <img
              className="relative flex-[0_0_auto]"
              alt="Frame"
              src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-1000004945.svg"
            />
          </div>

          <div className="flex flex-col items-start pt-0.5 pb-0 px-0 relative w-full">
            <p className="relative w-full mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-gray-color text-lg text-right tracking-[0.36px] leading-[38px]">
              Our Mission is to Empower every small and marginal farmer across
              india with the tool knowledge, and access they need to thrive.
            </p>
          </div>
        </div>

        <img
          className="relative w-72 h-72 rounded-[222px] object-cover"
          alt="Image"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/image-15.png"
        />

        <div className="flex flex-col items-start gap-[18px] relative flex-1">
          <div className="inline-flex items-center gap-[13px] relative">
            <img
              className="relative w-16 h-16"
              alt="Ph plant bold"
              src="https://c.animaapp.com/mesh79mkoIBd4M/img/ph-plant-bold.svg"
            />
            <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-primary-text text-[32px] tracking-[0.64px] leading-10 whitespace-nowrap">
              <span className="font-semibold text-[#2a2a2a] tracking-[0.20px]">
                Our{" "}
              </span>
              <span className="font-semibold text-[#2a2a2a] text-[28px] tracking-[0.16px]">
                Vision
              </span>
            </div>
          </div>

          <p className="relative w-full [font-family:'Poppins',Helvetica] font-normal text-gray-color text-lg tracking-[0.36px] leading-[38px]">
            We envision a rural india where sustainable farming is powered by
            innovation, and every farmer grows with dignity and prosperity.
          </p>
        </div>

        <img
          className="absolute w-[107px] h-[117px] -top-3.5 left-[392px]"
          alt="Vector"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/vector-10-1.svg"
        />

        <img
          className="absolute w-[107px] h-[117px] -top-3 left-[740px]"
          alt="Vector"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/vector-13.svg"
        />

        <img
          className="absolute w-[400px] h-[200px] top-[78px] left-[840px]"
          alt="Vector"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/vector-12.svg"
        />

        <img
          className="absolute w-[400px] h-[200px] top-[78px] left-0"
          alt="Vector"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/vector-14.svg"
        />
      </div>
    </section>
  );
};
