import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import Logo from "../app_chunks/Logo";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-dimondra-black text-dimondra-white">
      <div className="container relative z-10 py-16">
        <div className="grid grid-cols-1 place-items-start justify-items-end gap-16 lg:grid-cols-[.5fr_1.5fr]">
          {/* Brand */}
          <div>
            <Logo className="w-52" />

            <p className="mt-5 text-sm">
              Your One-Stop BPO Station for Efficient Back Office Support.
              Expert Solutions in Recruitment, HR Operations, IT, Operations,
              Marketing, and Business Strategy.
            </p>

            <div className="mt-8">
              <h3 className="mb-3 text-lg font-semibold">Follow Us</h3>

              <div className="flex space-x-4">
                <Link
                  href="https://www.facebook.com/share/19RRBYggDZ/?mibextid=wwXIfr"
                  className="rounded-xl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook className="h-7 w-7" />
                </Link>

                <Link
                  href="https://www.linkedin.com/company/dimondra/"
                  className="rounded-xl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-7 w-7" />
                </Link>

                <Link
                  href="https://www.instagram.com/dimondraco/"
                  className="rounded-xl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram className="h-7 w-7" />
                </Link>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="flex w-full flex-col items-start gap-12 lg:flex-row">
            {/* Most Visits */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Most Visits</h3>

              <ul className="space-y-2">
                <li>
                  <Link
                    href="/services/hr-services/staffing-solution"
                    className="hover:underline"
                  >
                    Staffing Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/hr-services/hr-operations"
                    className="hover:underline"
                  >
                    HR Operations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/hr-services/virtual-admin-support"
                    className="hover:underline"
                  >
                    Virtual Admin Support
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/organization-consulting/talent-management"
                    className="hover:underline"
                  >
                    Talent Management
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/career-development/career-advisory"
                    className="hover:underline"
                  >
                    Career Advisory
                  </Link>
                </li>
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Locations</h3>

              <ul className="space-y-2">
                <li>
                  <Link href="/locations/ksa" className="hover:underline">
                    </Link>
                  <Link href="/locations/ksa" className="hover:underline">
                    KSA
                  </Link>
                </li>
                <li>
                  <Link href="/locations/india" className="hover:underline">
                    </Link>
                  <Link href="/locations/india" className="hover:underline">
                    India
                  </Link>
                </li>
                <li>
                  <Link href="/locations/egypt" className="hover:underline">
                    </Link>
                  <Link href="/locations/egypt" className="hover:underline">
                    Egypt
                  </Link>
                </li>
                <li>
                  <Link href="/locations/uae" className="hover:underline">
                    </Link>
                  <Link href="/locations/uae" className="hover:underline">
                    UAE
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>

              <ul className="space-y-2">
                <li>
                  <Link href="/blogs" className="hover:underline">
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">
                    </Link>
                  <Link href="/about" className="hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Office */}
            <div>
              <h3 className="mb-4 text-lg font-semibold">Our Office</h3>

              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-1 h-5 w-5 shrink-0" />
                  <p className="max-w-[250px]">
                    UAE - SPC, E311, Sheikh Mohammed Bin Zayed Rd, Al Zahia,
                    Sharjah, U.A.E
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+971 56 278 7553</span>
                </div>

                <hr className="border-slate-100/40" />

                <div className="flex items-start gap-2">
                  <MapPin className="mt-1 h-5 w-5 shrink-0" />
                  <p className="max-w-[250px]">
                    KSA - Al Rawdah District, King Abdullah Road Riyadh 13313 –
                    8119, Saudi Arabia
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+966 11 494 4444</span>
                </div>

                <hr className="border-slate-100/40" />

                <div className="flex items-start gap-2">
                  <MapPin className="mt-1 h-5 w-5 shrink-0" />
                  <p className="max-w-[250px]">
                    EGY - Building 49, 3rd District, 4th Neighborhood Buildings
                    – Madinat El Shorouk, Cairo, Egypt.
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>+20 1000961220</span>
                </div>

                <hr className="border-slate-100/40" />

                <div className="mt-1 flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>Connect@dimondra.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Partners */}
      <div className="mb-8 w-full text-center">
        <h3 className="mb-3 font-semibold text-white">
          Trusted Payment Partners
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {[
            { src: "/Stripe.png", alt: "Stripe" },
            { src: "/Visa.png", alt: "Visa" },
            { src: "/mastercard.svg.png", alt: "Mastercard" },
            { src: "/paypal.png", alt: "PayPal" },
          ].map((payment) => (
            <div key={payment.alt} className="bg-gray-50 p-2">
              <Image
                src={payment.src}
                alt={payment.alt}
                width={100}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="relative z-10 bg-dimondra-tealDark py-3 text-center text-sm text-slate-50">
        &copy; {new Date().getFullYear()} Dimondra. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
