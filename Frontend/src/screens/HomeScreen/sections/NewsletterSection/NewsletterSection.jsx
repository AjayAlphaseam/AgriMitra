import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const NewsletterSection = () => {
  const features = [
    {
      icon: "https://c.animaapp.com/mesh79mkoIBd4M/img/vector-2.svg",
      title: "AI Crop Diagnosis",
      width: "w-[52px]",
      height: "h-12",
    },
    {
      icon: "https://c.animaapp.com/mesh79mkoIBd4M/img/vector-10.svg",
      title: "Real time expect help",
      width: "w-[43px]",
      height: "h-12",
    },
    {
      icon: "https://c.animaapp.com/mesh79mkoIBd4M/img/vector-8.svg",
      title: "Farm Inputs",
      width: "w-[53px]",
      height: "h-12",
    },
    {
      icon: "https://c.animaapp.com/mesh79mkoIBd4M/img/vector-6.svg",
      title: "Weather + Pest Alerts",
      width: "w-[47px]",
      height: "h-12",
    },
  ];

  return (
    <section className="flex h-[434px] items-center gap-[60px] px-[100px] py-[76px] relative w-full">
      <div className="flex flex-col items-start gap-[54px] relative flex-1 grow translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
        <div className="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col items-start gap-[18px] relative self-stretch w-full flex-[0_0_auto]">
            <h2 className="relative self-stretch mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#2a2a2a] text-[32px] tracking-[0] leading-[normal]">
              Instantly identify plants with a snap
            </h2>
          </div>

          <p className="relative self-stretch [font-family:'Poppins',Helvetica] font-normal text-gray-color text-lg tracking-[0] leading-[23px]">
            Snap a photo for instant plant ID, gaining quick insights on disease
            prevention, treatment, toxicity, care, uses, and symbolism, etc.
          </p>
        </div>

        <Button className="bg-[#46aa48] hover:bg-[#3d9440] inline-flex items-center justify-center gap-2.5 px-6 py-3 relative flex-[0_0_auto] rounded-xl h-auto transition-colors">
          <span className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-sm text-center tracking-[0] leading-6 whitespace-nowrap">
            Read More
          </span>
          <ChevronRightIcon className="relative w-1.5 h-[9px] text-white" />
        </Button>
      </div>

      <div className="inline-flex items-center gap-[42px] relative flex-[0_0_auto] mt-[-18.00px] mb-[-18.00px]">
        <div className="inline-flex flex-col justify-center gap-[42px] items-center relative flex-[0_0_auto]">
          {features.slice(0, 2).map((feature, index) => (
            <Card
              key={index}
              className="flex flex-col w-[308px] items-center justify-center gap-3 p-6 relative flex-[0_0_auto] bg-[#ffffff] rounded-3xl shadow-shadow-1 border-0 translate-y-[-1rem] animate-fade-in opacity-0"
              style={{ "--animation-delay": `${200 + index * 200}ms` }}
            >
              <CardContent className="p-0 flex flex-col items-center gap-3">
                <img
                  className={`relative ${feature.width} ${feature.height}`}
                  alt="Feature icon"
                  src={feature.icon}
                />
                <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-gray-color text-xl tracking-[0.40px] leading-[normal]">
                  {feature.title}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="inline-flex flex-col justify-center gap-[42px] items-center relative flex-[0_0_auto]">
          {features.slice(2, 4).map((feature, index) => (
            <Card
              key={index + 2}
              className="flex flex-col items-center justify-center gap-3 p-6 relative self-stretch w-full flex-[0_0_auto] bg-[#ffffff] rounded-3xl shadow-shadow-1 border-0 translate-y-[-1rem] animate-fade-in opacity-0"
              style={{ "--animation-delay": `${600 + index * 200}ms` }}
            >
              <CardContent className="p-0 flex flex-col items-center gap-3">
                <img
                  className={`relative ${feature.width} ${feature.height}`}
                  alt="Feature icon"
                  src={feature.icon}
                />
                <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-gray-color text-xl tracking-[0.40px] leading-[normal]">
                  {feature.title}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
