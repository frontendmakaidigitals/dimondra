"use client";
import React, { useEffect, useState } from "react";
import { postSlug } from "@/config/seo";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { MoveUpRight } from "lucide-react";
import { useSplitText } from "@/app/hooks/useSplitTExt";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Timestamp } from "firebase/firestore";
import Link from "next/link";
import BlogCardImage from "../app_chunks/BlogCardImage";
import { blogDateLabel, blogPlainText } from "@/lib/blog-text";

const Blogs = () => {
  interface Blog {
    id: string;
    title: string;
    content: string;
    imageURL: string;
    [key: string]: any;
    createdAt: Timestamp;
    author: string;
  }
  const [blogs, setBlogs] = useState<Blog[]>([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const snapshot = await getDocs(collection(db, "blogs"));
        const blogsData = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            title: data.title ?? "",
            content: data.content ?? "",
            imageURL: data.imageURL ?? "",
            createdAt: data.createdAt ?? "",
            author: data.author ?? "",
            ...data,
          };
        });
        // Newest first, as on the Blogs page.
        const time = (b: Blog) => b.createdAt?.toDate?.().getTime() ?? 0;

        setBlogs(blogsData.sort((x, y) => time(y) - time(x)));
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  useSplitText({
    selector: ".blogText",
    duration: 0.8,
    y: 80,
    alpha: 0,
    stagger: 0.01,
    trigger: ".blogTrigger",
    type: "chars, lines",
    linesClass: "line-wrapper++",
  });

  return (
    <div className="my-28">
      <div className="container blogTrigger">
        <h2 className="text-5xl blogText font-dmSans tracking-tighter lg:text-6xl mt-1 !leading-[5rem] font-[600] text-dimondra-black">
          Latest from the blog
        </h2>
        <div className="mt-8">
          <Carousel
            opts={{
              align: "start",
            }}
            className=" w-full "
          >
            <CarouselContent>
              {blogs.map((blog: Blog, index: number) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 pb-6 lg:basis-1/4"
                >
                  <div className="p-1 w-full relative">
                    <Card className="w-full">
                      <CardContent className="w-full px-1 pt-1 pb-5 ">
                        <BlogCardImage alt={blog.title || `blog ${index + 1}`} src={blog.imageURL} />
                        <div className="mt-3 px-2">
                          <h3 className=" font-bold line-clamp-2">
                        {/* Covers the whole card, so the image and text open the post too. */}
                        <Link
                          className="after:absolute after:inset-0 after:z-[1] after:content-['']"
                          href={`/blogs/${postSlug(blog)}`}
                        >
                          {blog.title}
                        </Link>
                      </h3>

                          <div className="mt-1">
                            {blog.content ? (
                              <p className="line-clamp-2 text-sm text-slate-600">{blogPlainText(blog.content)}</p>
                            ) : null}
                          </div>
                          <div className="flex mt-2 text-xs  items-center justify-between ">
                            <span>{blog.author}</span>
                            <span className="">
                              {blog.createdAt && blog.createdAt.toDate
                                ? blogDateLabel(blog.createdAt.toDate().getTime())
                                : ""}
                            </span>
                          </div>
                          <Link
                            href={`/blogs/${postSlug(blog)}`}
                            aria-hidden="true"
                            tabIndex={-1}
                            className="absolute z-[2] right-4 bottom-1 translate-y-1/2 bg-dimondra-teal hover:bg-dimondra-tealDark text-dimondra-white rounded-lg p-2"
                          >
                            <MoveUpRight aria-hidden="true" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute top-1/2 left-2 lg:-left-10 flex items-center justify-center">
              <CarouselPrevious className="relative left-0 translate-x-0 hover:translate-x-0 hover:bg-primary/90" />
            </div>
            <div className="absolute top-1/2 right-2 lg:-right-10 flex items-center justify-center">
              <CarouselNext className="relative right-0 translate-x-0 hover:translate-x-0 hover:bg-primary/90" />
            </div>
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
