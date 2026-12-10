"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Sidebar = () => {
  const path = usePathname();
  const links = [
    { title: "Overview", link: "/services/career-development/hr" },
    { title: "aPHRi™", link: "/services/career-development/hr/aphri" },
    { title: "PHRi™", link: "/services/career-development/hr/phri" },
    { title: "SPHRi™", link: "/services/career-development/hr/sphri" },
    { title: "GPHR™", link: "/services/career-development/hr/gphr" },
    { title: "HRCI Preparation", link: "/services/career-development/hr/hrci" },
    { title: "FAQs", link: "/services/career-development/hr/faqs" },
  ];
  return (
    <aside className="bg-white lg:sticky w-full z-20 left-0 top-20  border-r rounded-md border-gray-200 p-6 space-y-6">
      <nav className="text-gray-800 text-sm">
        <h2 className="font-bold text-dimondra-tealDark mb-2">
          About HRCI Certifications
        </h2>
        <ul className="space-y-1 mt-5 w-full">
          {links.map((link, idx) => (
            <React.Fragment key={idx}>
              <li>
                <Link href={link.link} className="!w-full !h-full">
                  <button
                    className={`p-2  text-start rounded-lg w-full ${path == link.link ? "bg-teal-700 text-slate-50" : " hover:bg-teal-600 hover:text-dimondra-white"}`}
                  >
                    {link.title}
                  </button>
                </Link>
              </li>

              {link.title === "GPHRi™" && (
                <hr className="my-4 border-dimondra-tealDark" />
              )}
            </React.Fragment>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
