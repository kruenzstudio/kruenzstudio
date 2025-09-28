// src/components/BeforeAfterSlider.tsx
import React from "react";
import ReactCompareImage from "react-compare-image";

export interface BeforeAfterSliderProps {
  before: string;
  after: string;
}

const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ before, after }) => {
  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow-lg border border-white/10">
      <ReactCompareImage
        leftImage={before}
        rightImage={after}
        sliderLineColor="#dfce82"   // 🔥 matches your gold accent
        sliderLineWidth={2}
        handle={
          <div className="w-6 h-6 bg-[#dfce82] rounded-full shadow-md border border-white flex items-center justify-center">
            <div className="w-2 h-2 bg-black rounded-full" />
          </div>
        } // 🔥 custom handle
      />
    </div>
  );
};

export default BeforeAfterSlider;