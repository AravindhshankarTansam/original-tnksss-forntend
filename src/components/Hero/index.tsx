"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getHeroText } from "@/config/apiService";

// TypeScript interface for your HeroText data
interface HeroText {
  id: number;
  title_en: string;
  title_ta: string;
  description_en: string;
  description_ta: string;
  is_public: number;
  created_at: string;
  updated_at: string;
}

const Hero = () => {
  const [heroText, setHeroText] = useState<HeroText | null>(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchHeroText = async () => {
    try {
      const json = await getHeroText();
      if (json.success && json.data.length > 0) {
        setHeroText(json.data[0]);
      }
    } catch (error) {
      console.error("Error fetching hero text:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchHeroText();
}, []);

  if (loading) return <p>Loading hero section...</p>;
  if (!heroText) return <p>No hero text found</p>;

  return (
    <>
      <section
        id="home"
        className="relative z-10 overflow-hidden bg-white pb-16 pt-[120px] dark:bg-gray-dark md:pb-[120px] md:pt-[150px] xl:pb-[160px] xl:pt-[180px] 2xl:pb-[200px] 2xl:pt-[210px]"
      >
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <div className="mx-auto max-w-[800px] text-center">
                <h1 className="mb-5 text-2xl font-bold leading-tight text-black dark:text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
                  <span style={{ color: "#4a6cf7" }}>TNKSSS</span> – {heroText.title_en}
                </h1>
                <p
                  className="mb-10 text-base leading-relaxed! text-body-color dark:text-body-color-dark sm:text-lg md:text-xl"
                  dangerouslySetInnerHTML={{ __html: heroText.description_en }}
                />
                <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                  <Link
                    href="/signin"
                    className="rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
                  >
                    Sign up TODAY
                  </Link>
                  <Link
                    href="/signup"
                    className="inline-block rounded-xs bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90 dark:bg-white/10 dark:text-white dark:hover:bg-white/5"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative SVGs */}
        <div className="absolute right-0 top-0 z-[-1] opacity-30 lg:opacity-100">
          {/* ... your existing top-right SVG ... */}
        </div>
        <div className="absolute bottom-0 left-0 z-[-1] opacity-30 lg:opacity-100">
          {/* ... your existing bottom-left SVG ... */}
        </div>
      </section>
    </>
  );
};

export default Hero;
