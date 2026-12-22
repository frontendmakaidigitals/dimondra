import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "./contact-form-client";
import { ORG } from "@/config/seo";

const offices: {
  country: string;
  legalName?: string;
  licenceAddress?: string;
  address: string;
}[] = [
  {
    country: "United Arab Emirates",
    legalName: ORG.legalName,
    licenceAddress: ORG.licenceAddress,
    address:
      "SPC, E311, Sheikh Mohammed Bin Zayed Road, Al Zahia, Sharjah, UAE",
  },
  {
    country: "Saudi Arabia",
    address:
      "Al Rawdah District, King Abdullah Road, Riyadh 13313–8119, Saudi Arabia",
  },
  {
    country: "Egypt",
    address:
      "Building 49, 3rd District, 4th Neighborhood Buildings, Madinat El Shorouk, Cairo, Egypt",
  },
];

const ContactPage = () => {
  return (
    <main className="relative overflow-hidden pb-20 pt-28 sm:pt-32">
      {/* Top gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[100px] bg-gradient-to-b from-slate-800/70 via-slate-800/40 to-transparent"
      />

      {/* Contact hero */}
      <section
        aria-labelledby="contact-heading"
        className="relative z-10 mx-auto max-w-7xl px-4"
      >
        <div className="relative isolate grid overflow-hidden rounded-2xl bg-slate-100 lg:min-h-[700px] lg:grid-cols-2">
          {/* Background image */}
          <div className="absolute inset-0 -z-10 hidden lg:block">
            <Image
              src="/contactBG.png"
              alt="Contact Dimondra"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          {/* Form panel */}
          <div className="relative z-10 rounded-2xl bg-slate-50 p-6 shadow-xl sm:p-10 lg:my-8 lg:ml-8 lg:p-10">
            <div className="mb-8">
              <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
                Let’s connect
              </span>

              <h1
                id="contact-heading"
                className="font-dmSans text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl"
              >
                Get in Touch
              </h1>

              <p className="mt-3 max-w-md font-quicksand text-base font-semibold leading-relaxed text-slate-600">
                Have a question or looking to work together? We’d love to hear
                from you.
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Office information */}
      <ContactInfo />

      {/* What to contact us about */}
      <section
        aria-labelledby="help-heading"
        className="container mx-auto mt-16 px-4 sm:mt-24"
      >
        <h2
          id="help-heading"
          className="font-dmSans text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          How We Can Help
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Whether you are setting up in the UAE, hiring in Saudi Arabia, or
          building an offshore team in India or Egypt, our consultants can
          advise you on the right next step. Tell us a little about your
          business and the right person from our team will get back to you.
        </p>
        <ul className="mt-5 grid max-w-3xl gap-2 text-sm text-slate-700 sm:grid-cols-2 sm:text-base">
          <li>HR outsourcing, payroll and HR operations</li>
          <li>Recruitment and staffing solutions</li>
          <li>PRO, visa and government services</li>
          <li>Employer of Record (EOR) and offshore teams</li>
          <li>Business, legal and organisational consulting</li>
          <li>HRCI certifications and career advisory</li>
        </ul>
      </section>
    </main>
  );
};

function ContactInfo() {
  return (
    <section
      aria-labelledby="office-heading"
      className="container mx-auto mt-16 px-4 sm:mt-24"
    >
      <div className="mb-8">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Find us
        </span>

        <h2
          id="office-heading"
          className="mt-2 font-dmSans text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
        >
          Our Global Offices
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Connect with our teams across the Middle East and North Africa.
        </p>
      </div>

      <div className="grid items-stretch gap-5 lg:grid-cols-2">
        {/* Contact details */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Phone */}
          <a
            href="tel:+971562787553"
            className="group rounded-xl bg-teal-700 p-6 text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            <Phone
              aria-hidden="true"
              className="mb-4 size-8 transition-transform group-hover:scale-110"
            />
            <span className="mb-1 block text-sm text-white/70">Call us</span>
            <span className="text-lg font-semibold">+971 56 278 7553</span>
          </a>

          {/* Email */}
          <a
            href="mailto:Connect@dimondra.com"
            className="group rounded-xl bg-teal-700 p-6 text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            <Mail
              aria-hidden="true"
              className="mb-4 size-8 transition-transform group-hover:scale-110"
            />
            <span className="mb-1 block text-sm text-white/70">Email us</span>
            <span className="break-all text-lg font-semibold">
              Connect@dimondra.com
            </span>
          </a>

          {/* Office locations */}
          <address className="not-italic rounded-xl bg-teal-700 p-6 text-white sm:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <MapPin className="size-6" aria-hidden="true" />
              </div>

              <div>
                <h3 className="text-lg font-semibold">Visit Our Offices</h3>
                <p className="text-sm text-white/65">Our regional locations</p>
              </div>
            </div>

            <ul className="space-y-5">
              {offices.map((office) => (
                <li key={office.country} className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 size-4 shrink-0 text-white/65"
                    aria-hidden="true"
                  />

                  <div>
                    <span className="mb-1 block text-xs font-bold uppercase tracking-[0.15em] text-white/60">
                      {office.country}
                    </span>

                    {office.legalName ? (
                      <p className="mb-2 text-sm font-medium leading-relaxed text-white sm:text-base">
                        <span className="block font-bold">
                          {office.legalName}
                        </span>
                        {office.licenceAddress}
                      </p>
                    ) : null}

                    <p className="text-sm font-medium leading-relaxed text-white sm:text-base">
                      {office.address}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </address>
        </div>

        {/* Map */}
        <div className="relative min-h-[350px] overflow-hidden rounded-xl bg-slate-100 lg:min-h-full">
          <iframe
            title="Dimondra office location at Sharjah Publishing City"
            className="absolute inset-0 size-full border-0"
            src="https://maps.google.com/maps?q=Sharjah%20Publishing%20City&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
