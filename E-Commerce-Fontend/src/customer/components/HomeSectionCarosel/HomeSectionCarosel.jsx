import React, { useState, useRef } from "react";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Button } from "@headlessui/react";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";


const HomeSectionCarosel = ({data,sectionName}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const responsive = {
    0: { items: 1 },
    720: { items: 2 },
    1024: { items: 5 },
  };

  const slidePrev = () => {
    carouselRef.current.slidePrev();
    setActiveIndex(activeIndex - 1);
  };

  const slideNext = () => {
    carouselRef.current.slideNext();
    setActiveIndex(activeIndex + 1);
  };

  const syncActiveIndex = ({ item }) => setActiveIndex(item);

  const items = data
    .slice(0, 10)
    .map((item, index) => <HomeSectionCard key={index} product={item} />);

  return (
    <div className="relative px-4 lg:px-8">
      <h2 className="text-2xl font-extrabold">{sectionName}</h2>
      <div className="relative p-5">
        <AliceCarousel
          ref={carouselRef}
          items={items}
          disableButtonsControls
          responsive={responsive}
          disableDotsControls
          onSlideChanged={syncActiveIndex}
          activeIndex={activeIndex}
        />
        {/* Right Button - Only show if not at the end */}
        {activeIndex < items.length - 5 && (
          <Button
            onClick={slideNext}
            className="z-50 bg-white absolute top-1/2 -right-5 transform -translate-y-1/2 p-2 rounded-full shadow-md hover:bg-gray-100"
            aria-label="next"
          >
            <KeyboardArrowRightIcon sx={{ color: "black" }} />
          </Button>
        )}

        {/* Left Button - Only show if not at the start */}
        {activeIndex > 0 && (
          <Button
            onClick={slidePrev}
            className="z-50 bg-white absolute top-1/2 -left-5 transform -translate-y-1/2 p-2 rounded-full shadow-md hover:bg-gray-100"
            aria-label="previous"
          >
            <KeyboardArrowLeftIcon sx={{ color: "black" }} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default HomeSectionCarosel;
