"use client";

import { useEffect, useState } from "react";
import { getAboutUs } from "@/config/apiService";

type AboutItem = {
  id: number;
  title_en: string;
  title_ta: string;
  description_en: string;
  description_ta: string;
  is_public: number;
};

const AboutSectionOne = () => {
  const [aboutItems, setAboutItems] = useState<AboutItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAboutUs();
        setAboutItems(data);
      } catch (error) {
        console.error("Failed to fetch About Us:", error);
        setAboutItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-center py-10">Loading About Us...</p>;
  if (!aboutItems.length) return <p className="text-center py-10">No About Us data found</p>;

  return (
    <section id="about" className="pt-16 md:pt-20 lg:pt-28">
      <div className="container mx-auto flex flex-wrap lg:flex-nowrap gap-6">

        {/* Left Side - Titles */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          {aboutItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`
                px-4 py-3 rounded transition-colors text-left
                ${item.is_public
                  ? activeIndex === index
                    ? "bg-primary text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"}
              `}
              disabled={!item.is_public}
            >
              {item.title_en}
            </button>
          ))}
        </div>

        {/* Right Side - Description */}
        <div className="w-full lg:w-2/3 bg-white p-6 rounded shadow">
          {aboutItems[activeIndex] && (
            <div
              dangerouslySetInnerHTML={{ __html: aboutItems[activeIndex].description_en }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutSectionOne;
