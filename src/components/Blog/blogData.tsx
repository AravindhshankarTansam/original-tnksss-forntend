import { getGallery } from "@/config/apiService";

export interface GalleryItem {
  id: number;
  title_en: string;
  description_en: string;
  image: string;
  publish_date: string;
}

// Function to fetch gallery data
export const fetchGalleryData = async (): Promise<GalleryItem[]> => {
  const data = await getGallery(); // fetch from API
  if (!data) return [];

  return data.map((item: any) => ({
    id: item.id,
    title_en: item.title_en || "",
    description_en: item.description_en || "",
    image: item.image.startsWith("http")
      ? item.image
      : `${typeof window !== "undefined" ? window.location.origin : ""}${item.image}`,
    publish_date: item.publish_date || "",
  }));
};
