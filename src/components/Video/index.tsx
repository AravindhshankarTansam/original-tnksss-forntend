"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SectionTitle from "../Common/SectionTitle";
import { getSlider } from "@/config/apiService";

export default function VideoSlider() {
  const [slides, setSlides] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const data = await getSlider();
        if (data.success) setSlides(data.data);
      } catch (error) {
        console.error("Failed to fetch slider images:", error);
      }
    };
    fetchSlides();
  }, []);

  // Auto-change slide every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 10000); // 10 seconds
    return () => clearInterval(interval);
  }, [slides]);

  if (slides.length === 0) return <p>Loading slider...</p>;

  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28">
      {/* <div className="container">
        <SectionTitle
          title="We are ready to help"
          paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
          center
          mb="80px"
        />
      </div> */}

      <div className="relative overflow-hidden">
        <div className="-mx-4 flex flex-wrap justify-center">
          <div className="w-full px-4 max-w-[770px] relative">
            <div className="relative aspect-[77/40] rounded-md overflow-hidden">
              <Image
                src={slides[current].images[0]}
                alt={`slide ${current + 1}`}
                className="object-cover transition-all duration-500"
                fill
              />

            </div>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    current === index ? "bg-primary" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Decorative background */}
        <div className="absolute right-0 bottom-0 left-0 z-[-1] h-full w-full bg-[url(/images/video/shape.svg)] bg-cover bg-center bg-no-repeat"></div>
      </div>
    </section>
  );
}
