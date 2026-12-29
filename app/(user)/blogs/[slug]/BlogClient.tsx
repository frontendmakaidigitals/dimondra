// app/blog/[slug]/BlogClient.tsx
"use client";
import { optimizedImage } from "@/lib/image-url";
import {
  User,
  Facebook,
  Twitter,
  Linkedin,
  Calendar,
  Forward,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";
import { usePathname } from "next/navigation";
import Blogs from "../../(homepage)/Blogs";
import { LexicalContent } from "@/components/blocks/editor-00/lexical-content";
import { BlogFaqList } from "@/components/blog-faq";
import { Divider } from "@heroui/divider";
export default function BlogClient({ blog }: { blog: any }) {
  const pathname = usePathname();
  const blogURL = `https://dimondra.com${pathname}`;
  const blogTitle = blog?.title || "";

  function calculateReadTime(text: string) {
    const wordsPerMinute = 200;
    const wordCount = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  }

  return (
    <main className="pt-28 relative container ">
      <div className="flex flex-col items-center">
        <p className="p-2 text-xs bg-teal-100 text-teal-700 rounded-lg font-bold font-quicksand text-center mb-2">
          {blog?.category}
        </p>
        <h1 className="text-4xl max-w-4xl lg:text-6xl tracking-tighter font-[600] text-center">
          {blog?.title}
        </h1>
      </div>

      <div className="flex flex-col items-center mt-8">
        {/* Blog Info */}
        <ul className="flex flex-row  justify-between lg:justify-center items-center gap-4 text-sm  sm:divide-y-0 sm:divide-x divide-slate-300 w-full  lg:px-0">
          <li className="flex items-center gap-3 py-2 sm:py-0">
            <div>
              <User size={16} />
            </div>
            <p>{blog?.author}</p>
          </li>
          <li className="flex items-center gap-2 py-2 sm:py-0 pl-0 sm:pl-3">
            <div>
              <Calendar size={"16"} />
            </div>
            {blog.createdAt ? <>{blog.createdAt}</> : null}
          </li>
          <li className="py-2 sm:py-0 pl-0 sm:pl-3 hidden lg:block">
            {blog?.plainText ? calculateReadTime(blog.plainText) : null}
          </li>
        </ul>

        {/* Social Share Buttons */}
        <div className="w-full max-w-2xl flex mt-8 justify-between items-center gap-2 mx-auto ">
          <Popover placement="bottom">
            <PopoverTrigger className="">
              <button className="flex text-sm bg-teal-950/20 font-[500] text-teal-900 px-3 lg:px-4 py-[.5rem] rounded-lg items-center gap-1">
                Follow us
                <span>
                  <Plus />
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="!w-52 bg-white/70 backdrop-filter backdrop-blur-lg">
              <div className=" py-1 !w-full">
                {[
                  { href: "https://www.linkedin.com/company/dimondra/", icon: "/linkedin.png", label: "Follow on LinkedIn" },
                  { href: "https://www.instagram.com/dimondraco/", icon: "/icon/instagram.svg", label: "Follow on Instagram" },
                  { href: "https://www.facebook.com/share/19RRBYggDZ/?mibextid=wwXIfr", icon: "/facebook.png", label: "Follow on Facebook" },
                  { href: "https://wa.me/971562787553", icon: "/whatsapp.png", label: "Chat on WhatsApp" },
                ].map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img src={s.icon} className="w-6" alt="" aria-hidden="true" />
                    <span className="!text-[.8rem]">{s.label}</span>
                  </a>
                ))}
              </div>
            </PopoverContent>
          </Popover>
          <ul className="grid grid-cols-4 lg:flex lg:flex-wrap lg:justify-center lg:items-center gap-1  ">
            <li className="w-full lg:w-auto">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blogTitle)}&url=${encodeURIComponent(blogURL)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                title="Share on X"
                className="w-full justify-center p-2 flex text-[#004D40] bg-teal-950/30 items-center gap-2  border border-slate-300  rounded-full "
              >
                <Twitter aria-hidden="true" />
              </a>
            </li>

            <li className="w-full lg:w-auto">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogURL)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook"
                title="Share on Facebook"
                className="w-full justify-center p-2 flex text-[#004D40] bg-teal-950/30 items-center gap-2  border border-slate-300  rounded-full "
              >
                <Facebook aria-hidden="true" />
              </a>
            </li>

            <li className="w-full lg:w-auto">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogURL)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                title="Share on LinkedIn"
                className="w-full justify-center p-2 flex text-[#004D40] bg-teal-950/30 items-center gap-2  border border-slate-300  rounded-full "
              >
                <Linkedin aria-hidden="true" />
              </a>
            </li>
            <Popover placement="bottom">
              <PopoverTrigger className="">
                <button aria-label="More share options" className="flex text-sm bg-teal-950/20 font-[500] text-teal-900 p-2 rounded-full items-center gap-1">
                  <Forward aria-hidden="true" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="!w-52 bg-white/70 backdrop-filter backdrop-blur-lg">
                <div className="py-1 !w-full">
                  <Link
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogURL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img src={"/facebook.png"} className="w-6" alt="Facebook" />
                    <span className="!text-[.8rem]">Facebook</span>
                  </Link>
                  <Divider />
                  <Link
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blogTitle)}&url=${encodeURIComponent(blogURL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img
                      src={"/twitter.png"}
                      className="w-6"
                      alt="Twitter / X"
                    />
                    <span className="!text-[.8rem]">X</span>
                  </Link>
                  <Divider />
                  <Link
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(blogTitle)}%20${encodeURIComponent(blogURL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img src={"/whatsapp.png"} className="w-6" alt="WhatsApp" />
                    <span className="!text-[.8rem]">Whatsapp</span>
                  </Link>
                  <Divider />
                  <Link
                    href={`mailto:?subject=${encodeURIComponent(blogTitle)}&body=${encodeURIComponent(blogURL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img src={"/mail.png"} className="w-6" alt="Email" />
                    <span className="!text-[.8rem]">Email</span>
                  </Link>
                  <Divider />
                  <Link
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogURL)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full hover:bg-slate-200 mb-1 justify-start p-2 flex text-slate-700 items-center gap-2 rounded-lg"
                  >
                    <img src={"/linkedin.png"} className="w-6" alt="LinkedIn" />
                    <span className="!text-[.8rem]">Linkedin</span>
                  </Link>
                </div>
              </PopoverContent>
            </Popover>
          </ul>
        </div>
      </div>

      <div className="w-full max-w-[1216px] mx-auto mt-12 rounded-xl overflow-hidden">
        <img
          src={optimizedImage(blog?.imageURL, 1600)}
          alt={blog?.title}
          className="w-full h-auto max-h-[690px] object-cover [aspect-ratio:auto_16/9]"
        />
      </div>
      <div className="max-w-3xl mx-auto ">
        <div className="mt-8">
          <LexicalContent className="blog-article" content={blog?.content} />
          <BlogFaqList faqs={blog?.faqs ?? []} heading={!blog?.faqInArticle} />
        </div>
      </div>
      <Blogs />
    </main>
  );
}
