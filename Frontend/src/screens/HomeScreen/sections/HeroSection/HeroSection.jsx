import { ArrowRightIcon, ChevronDownIcon, HeartIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

export const HeroSection = () => {
  const navigationItems = [
    { label: "Home", hasDropdown: false },
    { label: "Plant Encyclopedia", hasDropdown: true },
    { label: "Plant Care Guide", hasDropdown: false },
    { label: "About Us", hasDropdown: false },
    { label: "Newsletter", hasDropdown: true },
    { label: "More", hasDropdown: true },
  ];

  return (
    <section className="flex flex-col min-h-screen items-start relative w-full">
      {/* Navigation Bar */}
      <nav className="flex w-full justify-between px-[100px] py-3.5 bg-[#ffffff] shadow-shadow-1 items-center relative translate-y-[-1rem] animate-fade-in opacity-0">
        <img
          className="relative w-[59px] h-[38px]"
          alt="Efd f fc"
          src="https://c.animaapp.com/mesh79mkoIBd4M/img/e783fd52-f562-4fc0-924d-907e24e4f2de-1.png"
        />

        <div className="inline-flex items-start gap-[42px] relative flex-[0_0_auto]">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="inline-flex items-center justify-center gap-2.5 relative flex-[0_0_auto] cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#2a2a2a] text-base tracking-[0] leading-[normal]">
                {item.label}
              </div>
              {item.hasDropdown && (
                <ChevronDownIcon className="w-[9px] h-1.5" />
              )}
            </div>
          ))}
        </div>

        <div className="inline-flex items-center gap-4 relative flex-[0_0_auto]">
          <Button className="inline-flex items-center gap-2.5 px-6 py-3 relative flex-[0_0_auto] bg-[#46aa48] rounded-lg h-auto hover:bg-[#3d9440] transition-colors">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#ffffff] text-xs tracking-[0] leading-[normal]">
              Contact Us
            </div>
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-col flex-1 items-center justify-end gap-[54px] px-[100px] py-0 relative w-full">
        {/* Cards Grid */}
        <div className="inline-flex items-end justify-center gap-4 relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          {/* Statistics Card */}
          <div className="flex flex-col w-[221px] items-start gap-4 relative">
            <Card className="flex flex-col items-start gap-9 p-6 relative w-full bg-[#10613b] rounded-[36px] overflow-hidden border-none">
              <CardContent className="p-0 w-full">
                <img
                  className="h-[106px] top-[92px] absolute w-[221px] left-0"
                  alt="Group"
                  src="https://c.animaapp.com/mesh79mkoIBd4M/img/group-2.png"
                />

                <div className="relative w-full mt-[-1.00px] [font-family:'Oswald',Helvetica] font-semibold text-[#ffffff] text-[40px] tracking-[0] leading-[normal]">
                  95%
                </div>

                <div className="flex flex-col items-start gap-6 relative w-full flex-[0_0_auto] mt-6">
                  <div className="relative w-full mt-[-1.00px] [font-family:'Questrial',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0.20px] leading-[19.6px]">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et
                    massa mi. Aliquam in hendrerit urna. Pellentesque sit amet
                  </div>

                  <Button className="flex items-center justify-between pl-4 pr-2 py-2 relative w-full bg-[#ffffff29] rounded-[59px] h-auto hover:bg-[#ffffff40] transition-colors">
                    <div className="relative w-fit [font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-sm tracking-[0.20px] leading-[19.6px] whitespace-nowrap">
                      Learn More
                    </div>
                    <img
                      className="relative flex-[0_0_auto]"
                      alt="Frame"
                      src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-25.svg"
                    />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="flex h-[145px] items-end justify-center gap-2.5 p-5 relative w-full rounded-[36px] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,1)_100%),url(https://c.animaapp.com/mesh79mkoIBd4M/img/frame-1000004847.png)_50%_50%_/_cover] border-none">
              <CardContent className="flex flex-col items-center justify-between relative flex-1 h-full p-0">
                <div className="flex items-center justify-between relative w-full flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#ffffff] text-xs tracking-[0] leading-[normal]">
                    Latest News
                  </div>
                  <div className="font-semibold text-[#ffffff] text-[10px] leading-[normal] relative w-fit [font-family:'Poppins',Helvetica] tracking-[0]">
                    8 June 2025
                  </div>
                </div>

                <div className="relative w-full [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-[10px] tracking-[0] leading-[normal]">
                  The Agriculture AI Platform is designed to empower farmers by
                  providing AI
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education Card */}
          <Card className="flex flex-col w-[221px] h-[363px] items-center justify-end gap-2.5 px-[23px] py-[25px] relative rounded-[36px] overflow-hidden [background:url(https://c.animaapp.com/mesh79mkoIBd4M/img/frame-11.png)_50%_50%_/_cover] border-none">
            <CardContent className="p-0">
              <div className="relative w-[175px] [font-family:'Poppins',Helvetica] font-semibold text-[#ffffff] text-lg tracking-[0] leading-[27px]">
                Free maternal Education after child birth&nbsp;&nbsp;education
              </div>
            </CardContent>
          </Card>

          {/* Community Card */}
          <Card className="flex flex-col w-[262px] items-start gap-12 p-6 relative rounded-[36px] bg-[linear-gradient(180deg,rgba(132,240,134,0.5)_0%,rgba(222,255,223,0.5)_100%)] border-none">
            <CardContent className="p-0 w-full">
              <div className="relative w-full mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-primary-text text-[28px] text-center tracking-[0] leading-[normal]">
                Join 1000+
                <br />
                People donate
              </div>

              <Button className="flex items-center justify-between pl-4 pr-2 py-2 relative w-full bg-primary-color rounded-[58px] h-auto hover:bg-[#3d9440] transition-colors mt-12">
                <div className="relative w-fit [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-sm tracking-[0.20px] leading-[19.6px] whitespace-nowrap">
                  Join Community
                </div>
                <img
                  className="relative flex-[0_0_auto]"
                  alt="Frame"
                  src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-25.svg"
                />
              </Button>
            </CardContent>
          </Card>

          {/* Rotated Card */}
          <Card className="flex flex-col w-[221px] items-start relative bg-[#ffffff] rounded-[48px] overflow-hidden rotate-180 shadow-shadow-1 border-none">
            <CardContent className="p-0 relative w-full h-[362.7px]">
              <img
                className="relative w-full h-[362.7px] mr-[-867.00px] -rotate-180"
                alt="Union"
              />
              <img
                className="absolute w-[221px] h-[358px] top-0 left-0 -rotate-180"
                alt="Frame"
                src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-1000004928.svg"
              />
              <img
                className="absolute w-[187px] h-[124px] top-5 left-[17px] -rotate-180"
                alt="Frame"
                src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-1000004927.svg"
              />
            </CardContent>
          </Card>

          {/* Gallery and Maternal Help Cards */}
          <div className="flex flex-col w-[221px] items-start gap-4 relative">
            <Card className="flex flex-col h-[355px] items-center justify-between p-6 relative w-full bg-[#c9f363] rounded-[36px] overflow-hidden border-none">
              <CardContent className="p-0 relative w-full h-full flex flex-col justify-between">
                <img
                  className="h-[290px] top-[19px] absolute w-[221px] left-0"
                  alt="Group"
                  src="https://c.animaapp.com/mesh79mkoIBd4M/img/group-3.png"
                />

                <div className="relative w-full mt-[-286.51px] [font-family:'Poppins',Helvetica] font-bold text-[#2d2d2d] text-4xl text-center tracking-[0] leading-[43px]">
                  Gallery
                </div>

                <Button className="flex items-center justify-between pl-4 pr-2 py-2 relative w-full mt-[-285.51px] bg-[#0000004c] rounded-[41.23px] overflow-hidden backdrop-blur-[4.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4.5px)_brightness(100%)] h-auto hover:bg-[#00000060] transition-colors">
                  <div className="relative w-20 [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-sm tracking-[0.20px] leading-[19.6px]">
                    See all our moments
                  </div>
                  <img
                    className="relative w-[54px] h-[54px]"
                    alt="Frame"
                    src="https://c.animaapp.com/mesh79mkoIBd4M/img/frame-24-1.svg"
                  />
                </Button>
              </CardContent>
            </Card>

            <Card className="flex flex-col items-start gap-2.5 px-6 py-8 relative w-full bg-primary-color rounded-[36px] overflow-hidden border-none">
              <CardContent className="p-0">
                <div className="inline-flex items-center gap-[15px] relative flex-[0_0_auto] mr-[-2.00px]">
                  <HeartIcon className="w-10 h-10 text-white fill-white" />
                  <div className="relative w-[120px] mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#ffffff] text-2xl tracking-[0] leading-[27px]">
                    Home for
                    <br />
                    Maternal Help
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Hero Text and Buttons */}
        <div className="flex flex-col w-[959px] items-center gap-[18px] absolute top-[73px] left-[237px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <div className="flex flex-col items-start gap-[18px] relative w-full flex-[0_0_auto]">
            <div className="flex flex-col items-center justify-center gap-3 relative w-full flex-[0_0_auto]">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#2a2a2a] text-xl text-center tracking-[0.40px] leading-[normal]">
                Welcome to AgriMitra
              </div>

              <div className="font-normal text-transparent text-[54px] text-center leading-[54px] relative w-fit [font-family:'Poppins',Helvetica] tracking-[0]">
                <span className="font-semibold text-[#46aa48] leading-[71.9px]">
                  #1 FREE
                </span>
                <span className="font-medium text-[#2a2a2a] leading-[0.1px]">
                  &nbsp;
                </span>
                <span className="font-semibold text-[#2a2a2a] text-4xl leading-[48.0px]">
                  app for crop diagnosis and treatments
                </span>
              </div>
            </div>

            <div className="relative w-full [font-family:'Poppins',Helvetica] font-normal text-gray-color text-base text-center tracking-[0] leading-[23px]">
              The Agriculture AI Platform is designed to empower farmers by
              providing AI-driven insights for crop yield improvement, disease
              diagnosis, and recommendations for pesticides and insecticides.
            </div>
          </div>

          <div className="inline-flex items-start gap-8 relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
            <Button
              variant="outline"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 relative flex-[0_0_auto] rounded-xl border border-solid border-[#46aa48] bg-transparent h-auto hover:bg-[#46aa48] hover:text-white transition-colors"
            >
              <div className="text-[#46aa48] text-xl text-center leading-6 whitespace-nowrap relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium tracking-[0] hover:text-white transition-colors">
                Newsletter
              </div>
            </Button>

            <Button className="inline-flex items-center justify-center gap-2.5 px-6 py-4 relative flex-[0_0_auto] bg-primary-color rounded-xl h-auto hover:bg-[#3d9440] transition-colors">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-medium text-[#ffffff] text-xl text-center tracking-[0] leading-6 whitespace-nowrap">
                Download App
              </div>
              <ArrowRightIcon className="w-1.5 h-[9px] text-white" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
