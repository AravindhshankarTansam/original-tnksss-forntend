import { Blog } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";

const SingleBlog = ({ blog }: { blog: Blog }) => {
  const { id, title, image, description_en, publishDate } = blog;

  return (
    <div className="group shadow-one hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark relative overflow-hidden rounded-xs bg-white duration-300">
      <div className="p-6 sm:p-8">
        <h3>
          <Link
            href={`/blog/${id}`}
            className="hover:text-primary mb-4 block text-xl font-bold text-black dark:text-white"
          >
            {title}
          </Link>
        </h3>
        <p className="text-body-color mb-6 text-base">
          {description_en.substring(0, 120)}...
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {new Date(publishDate).toDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
