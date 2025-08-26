import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const AppInfoSection = () => {
  const cardData = [
    {
      title: "What is AgriMitra?",
      description:
        "AgriMitra is an AI-powered digital platform built to support India's hardworking farmers. From diagnosing crop issues in seconds to connecting with agricultural experts, checking mandi prices, and accessing farm input products — all in local languages — we bring tech right to the field...",
      image: "https://c.animaapp.com/mesh79mkoIBd4M/img/rectangle-168-1.png",
    },
    {
      title: "What is AgriMitra?",
      description:
        "AgriMitra is an AI-powered digital platform built to support India's hardworking farmers. From diagnosing crop issues in seconds to connecting with agricultural experts, checking mandi prices, and accessing farm input products — all in local languages — we bring tech right to the field...",
      image: "https://c.animaapp.com/mesh79mkoIBd4M/img/rectangle-168-1.png",
    },
  ];

  return (
    <section className="flex items-center justify-around gap-[42px] pt-[76px] pb-[100px] px-[100px] w-full">
      <div className="flex items-center gap-[54px] flex-1">
        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] flex flex-col w-[312px] items-start gap-4">
          <div className="flex flex-col items-start gap-2 w-full">
            <h2 className="[font-family:'Poppins',Helvetica] font-normal text-[32px] tracking-[0.96px] leading-[normal]">
              <span className="font-semibold text-[#101010] tracking-[0.31px]">
                Newsletter Stay Connected{" "}
              </span>
              <span className="font-semibold text-[#3d8b44] tracking-[0.31px]">
                with AgriMitra{" "}
              </span>
            </h2>

            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-color text-lg tracking-[0.36px] leading-8">
              Get the latest updates on farming tips, expert guidance,
              AI-powered tools, government schemes, and upcoming AgriMitra app
              features — straight to your inbox.
            </p>
          </div>

          <img
            className="flex-[0_0_auto]"
            alt="Frame"
            src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-427319048.svg"
          />
        </div>

        <div className="inline-flex items-center gap-6 flex-[0_0_auto] mr-[-70.00px]">
          {cardData.map((card, index) => (
            <Card
              key={index}
              className={`translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${200 + index * 200}ms] w-[460px] rounded-3xl overflow-hidden border-0 shadow-none`}
            >
              <CardContent className="p-0 relative">
                <img
                  className="w-full h-[521px] rounded-[10px] object-cover"
                  alt="Rectangle"
                  src={card.image}
                />

                <div className="flex flex-col w-[412px] items-start gap-4 absolute top-[200px] left-6">
                  <div className="flex flex-col items-start gap-2 w-full">
                    <div className="flex flex-col items-start gap-[18px] w-full">
                      <h3 className="[font-family:'Poppins',Helvetica] font-normal text-2xl tracking-[0] leading-[normal]">
                        <span className="font-semibold text-[#ffffff]">
                          What is{" "}
                        </span>
                        <span className="font-semibold text-[#46aa48]">
                          AgriMitra?
                        </span>
                      </h3>
                    </div>

                    <p className="w-[397px] [font-family:'Poppins',Helvetica] font-normal text-[#ffffff] text-base tracking-[0.32px] leading-[27px]">
                      {card.description}
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    className="h-auto border border-solid border-[#ffffff] bg-transparent hover:bg-white/10 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl transition-colors"
                  >
                    <span className="[font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-sm text-center tracking-[0] leading-6 whitespace-nowrap">
                      Read More
                    </span>
                    <ChevronRightIcon className="w-1.5 h-[9px] text-white" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
