import React from "react";
import { AppInfoSection } from "./sections/AppInfoSection/AppInfoSection";
import { FeaturesSection } from "./sections/FeaturesSection/FeaturesSection";
import { GallerySection } from "./sections/GallerySection/GallerySection";
import { HeroSection } from "./sections/HeroSection/HeroSection";
import { MissionSection } from "./sections/MissionSection/MissionSection";
import { NewsletterSection } from "./sections/NewsletterSection/NewsletterSection";
import { VisionSection } from "./sections/VisionSection/VisionSection";

export const HomeScreen = () => {
  return (
    <div
      className="flex flex-col items-start relative bg-[#ffffff] overflow-hidden"
      data-model-id="1:17"
    >
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] w-full">
        <HeroSection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] w-full">
        <GallerySection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] w-full">
        <NewsletterSection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] w-full">
        <FeaturesSection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms] w-full">
        <AppInfoSection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms] w-full">
        <MissionSection />
      </div>
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1200ms] w-full">
        <VisionSection />
      </div>
    </div>
  );
};
