import { fetchGalleryData } from "@/components/Blog/blogData";
import Image from "next/image";
import { notFound } from "next/navigation";

interface BlogDetailsPageProps {
  params: { id: string };
}

const BlogDetailsPage = async ({ params }: BlogDetailsPageProps) => {
  const blogs = await fetchGalleryData();
  const blog = blogs.find((b) => b.id === Number(params.id));

  if (!blog) return notFound();

  return (
    <section className="pt-[150px] pb-[120px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap justify-center">
          <div className="w-full px-4 lg:w-8/12">
            <div>
              {/* Blog Title */}
              <h2 className="mb-8 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                {blog.title_en}
              </h2>

              {/* Meta Info */}
              <div className="border-b border-body-color/10 mb-10 flex flex-wrap items-center justify-between pb-4 dark:border-white/10">
                <div className="flex items-center">
                  <div className="mr-4">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full">
                      <Image
                        src={blog.image || "/images/default-author.png"}
                        alt={blog.title_en}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <span className="text-body-color text-sm">
                    {new Date(blog.publish_date).toDateString()}
                  </span>
                </div>
              </div>

              {/* Blog Description */}
              <p className="text-body-color mb-10 text-base leading-relaxed">
                {blog.description_en}
              </p>

              {/* Blog Image */}
              <div className="mb-10 w-full overflow-hidden rounded-md">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={blog.image}
                    alt={blog.title_en}
                    fill
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailsPage;
