import { MapPin } from "lucide-react";

import { ORG } from "@/config/seo";

/** Registered company name and trade licence address. */
const CompanyDetails = () => {
  return (
    <section
      aria-labelledby="company-details-heading"
      className="container mx-auto px-4 py-12"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <h2
          className="font-dmSans text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          id="company-details-heading"
        >
          Company Details
        </h2>
        <address className="mt-4 not-italic leading-relaxed text-slate-600">
          <span className="block text-lg font-semibold text-slate-900">
            {ORG.legalName}
          </span>
          <MapPin
            aria-hidden="true"
            className="mr-1 inline-block size-4 align-[-2px] text-teal-700"
          />
          {ORG.licenceAddress}
        </address>
      </div>
    </section>
  );
};

export default CompanyDetails;
