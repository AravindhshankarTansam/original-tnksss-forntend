"use client";

import { useEffect, useState } from "react";
import SingleBlog from "@/components/Blog/SingleBlog";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { fetchGalleryData } from "@/components/Blog/blogData"; // fetch function
import { Blog } from "@/types/blog";

const BlogPage = () => {
  const [blogData, setBlogData] = useState<Blog[]>([]);

useEffect(() => {
  const fetchData = async () => {
    const galleryItems = await fetchGalleryData();

    const blogs: Blog[] = galleryItems.map((item) => ({
      id: item.id,
      title: item.title_en,
      description_en: item.description_en, // required by Blog
      image: item.image,
      publishDate: item.publish_date,
    }));

    setBlogData(blogs);
  };

  fetchData();
}, []);


  return (
    <>
      <Breadcrumb
        pageName="Gallery"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />

      <section className="pt-[120px] pb-[120px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap justify-center">
            {blogData.map((blog) => (
              <div
                key={blog.id}
                className="w-full px-4 md:w-2/3 lg:w-1/2 xl:w-1/3"
              >
                <SingleBlog blog={blog} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
