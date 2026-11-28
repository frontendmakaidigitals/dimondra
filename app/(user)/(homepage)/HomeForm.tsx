import { Headset, Mail } from "lucide-react";
import SplitText from "@/components/split-text";
import HomeFormClient from "./form-client";

const HomeForm = () => {
  return (
    <section className="pt-12 pb-16">
      <div className="container max-w-7xl formTrigger grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Static Contact Information */}
        <div className="max-w-md">
          <SplitText
            as="span"
            className="text-sm font-quicksand font-[500] text-dimondra-black"
            type="chars, lines"
            trigger=".formTrigger"
          >
            We're here to help you
          </SplitText>

          <SplitText
            as="h1"
            className="text-5xl lg:text-6xl font-dmSans tracking-tighter font-[600] text-dimondra-black mt-3"
            type="chars, lines"
            trigger=".formTrigger"
          >
            Get in Touch with Us
          </SplitText>

          <SplitText
            as="p"
            className="text-dimondra-black font-quicksand font-[600] mt-4"
            type="chars, lines"
            trigger=".formTrigger"
          >
            We'd love to hear from you! Whether you're looking for a service,
            partnership, or simply have a question, reach out and we'll get
            back to you shortly.
          </SplitText>

          <div className="mt-14">
            <div className="flex items-start gap-5">
              <Mail className="size-8 text-dimondra-black" />

              <div className="text-dimondra-black">
                <h4 className="font-[600] text-lg">Email</h4>
                <p className="text-sm">Connect@dimondra.com</p>
              </div>
            </div>

            <div className="flex items-start gap-5 mt-5">
              <Headset className="size-8 text-dimondra-black" />

              <div className="text-dimondra-black">
                <h4 className="font-[600] text-lg">Phone Number</h4>
                <p className="text-sm">+971 56 278 7553</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Form */}
        <HomeFormClient />

      </div>
    </section>
  );
};

export default HomeForm;