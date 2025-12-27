import React, { useRef } from "react";

import trend1 from "../assets/trend1.png";
import trend2 from "../assets/trend2.jpg";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";
import trend5 from "../assets/trend5.avif";
import trend6 from "../assets/trend6.webp";

const Trends = () => {
  const scrollRef = useRef(null);

  const movies = [
    { id: 1, img: trend1 },
    { id: 2, img: trend2 },
    { id: 3, img: trend3 },
    { id: 4, img: trend4 },
    { id: 5, img: trend5 },
    { id: 6, img: trend6 },
  ];

  const scroll = (dir) => {
    if (dir === "left") {
      scrollRef.current.scrollLeft -= 400;
    } else {
      scrollRef.current.scrollLeft += 400;
    }
  };

  return (
    <section className="bg-black pt-10 relative group overflow-hidden">
      
      {/* Heading */}
      <h2 className="text-white text-2xl font-bold px-14 mb-6">
        Trending Now
      </h2>

      {/* Left Button */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-[45%] z-20 
                   h-[320px] w-12 
                   bg-black/60 text-white text-3xl 
                   opacity-0 group-hover:opacity-100 
                   flex items-center justify-center transition"
      >
        ‹
      </button>

      {/* Slider */}
      <div
        ref={scrollRef}
        className="flex gap-20 overflow-x-scroll scroll-smooth px-20 pb-24 no-scrollbar"
      >
        {movies.map((movie, index) => (
          <div
            key={movie.id}
            className="relative min-w-[220px] h-[320px] flex-shrink-0 pl-16"
          >
            {/* Image */}
            <img
              src={movie.img}
              alt="trend"
              className="w-full h-full object-cover rounded-xl"
            />

            {/* Netflix Style Number */}
            <span
              className="absolute left-0 bottom-6 
                         text-[140px] font-black 
                         leading-none text-black select-none"
              style={{ WebkitTextStroke: "3px white" }}
            >
              {index + 1}
            </span>
          </div>
        ))}
      </div>

      {/* Right Button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-[45%] z-20 
                   h-[320px] w-12 
                   bg-black/60 text-white text-3xl 
                   opacity-0 group-hover:opacity-100 
                   flex items-center justify-center transition"
      >
        ›
      </button>
    </section>
  );
};

export default Trends;