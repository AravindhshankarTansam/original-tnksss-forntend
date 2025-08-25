"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getFooter } from "@/config/apiService";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";


// TypeScript types
interface HeaderLink {
  en: string | null;
  ta: string | null;
  url: string | null;
}

interface Header {
  en: string | null;
  ta: string | null;
  links: HeaderLink[];
}

  interface FooterData {
  id: number;
  image: string;
  description_en: string;
  description_ta: string;
  facebook: string;
  twitter: string;
  instagram: string;
  headers: Header[];
}

const Footer = () => {
  const [footerData, setFooterData] = useState<FooterData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const response = await getFooter();
        if (response.data && response.data.length > 0) {
          const raw = response.data[0];

          // Transform headers dynamically
          const headers: Header[] = [1, 2, 3].map((i) => ({
            en: raw[`header${i}_en`],
            ta: raw[`header${i}_ta`],
            links: [1, 2, 3, 4].map((j) => ({
              en: raw[`header${i}_link${j}_en`],
              ta: raw[`header${i}_link${j}_ta`],
              url: raw[`header${i}_link${j}_url`],
            })),
          }));

          setFooterData({
            id: raw.id,
            image: raw.image,
            description_en: raw.description_en,
            description_ta: raw.description_ta,
            facebook: raw.facebook,
            twitter: raw.twitter,
            instagram: raw.instagram,
            headers,
          });
        }
      } catch (error) {
        console.error("Failed to fetch footer:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFooter();
  }, []);

  if (loading) return <p>Loading footer...</p>;
  if (!footerData) return <p>No footer data found</p>;

  return (
    <footer className="relative z-10 bg-white pt-16 dark:bg-gray-dark md:pt-20 lg:pt-24">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          {/* Left section */}
          <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-5/12">
            <div className="mb-12 max-w-[360px] lg:mb-16">
              <Link href="/" className="mb-8 inline-block">
                <span className="text-[#4a6cf7] dark:text-[#fff] text-2xl font-bold">
                  <span>/</span> TNKSSS <span>/</span>
                </span>
              </Link>
              <p className="mb-9 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                {footerData.description_en}
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href={footerData.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  <FaFacebookF size={20} />
                </a>
                <a
                  href={footerData.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-400 dark:text-gray-300 dark:hover:text-blue-300 transition-colors duration-300"
                >
                  <FaTwitter size={20} />
                </a>
                <a
                  href={footerData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-pink-500 dark:text-gray-300 dark:hover:text-pink-400 transition-colors duration-300"
                >
                  <FaInstagram size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Header sections */}
          {footerData.headers.map((header, idx) =>
            header.en ? (
              <div key={idx} className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
                <div className="mb-12 lg:mb-16">
                  <h2 className="mb-10 text-xl font-bold text-black dark:text-white">{header.en}</h2>
                  <ul>
                    {header.links.map(
                      (link, linkIdx) =>
                        link.en && (
                          <li key={linkIdx}>
                            <Link
                              href={link.url || "#"}
                              className="mb-4 inline-block text-base text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                            >
                              {link.en}
                            </Link>
                          </li>
                        )
                    )}
                  </ul>
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
