"use client";

import { useState, type FormEvent } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight } from "lucide-react";

import { Select, SelectItem } from "@heroui/react";
import { Input, Textarea } from "@heroui/input";
import { PhoneInput } from "../app_chunks/phone-input";

import { getFirestore, collection, addDoc } from "firebase/firestore";
import { addToast } from "@heroui/toast";

import { motion, AnimatePresence } from "motion/react";
import { Spinner } from "@heroui/spinner";

interface FormDataState {
  firstName: string;
  lastName: string;
  email: string;
  phone: {
    country: string;
    contact: string;
  };
  message: string;
  subject: string;
}

const initialFormData: FormDataState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: {
    country: "",
    contact: "",
  },
  message: "",
  subject: "",
};

const servicesList = [
  "Staffing Solution",
  "HR Operations",
  "Virtual Admin Support",
  "PRO & Government Services",
  "Organizational Planning",
  "Talent Management",
  "Business Management",
  "Legal Management",
  "HR Certifications (aPHRi, PHRi...)",
  "Career Advisory",
  "Call Center Support",
  "Facility Management",
  "IT Support",
  "Digital Services",
];

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const [formData, setFormData] = useState<FormDataState>(initialFormData);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.phone.contact) {
      setPhoneError(true);
      return;
    }

    setLoading(true);

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    try {
      const db = getFirestore();
      const contactRef = collection(db, "contact");

      // Save contact information to Firestore
      await addDoc(contactRef, {
        name: fullName,
        email: formData.email,
        countryCode: formData.phone.country,
        contact: formData.phone.contact,
        message: formData.message,
        subject: formData.subject,
        createdAt: new Date(),
      });

      // Send contact email
      const resp = await fetch("/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fullName,
          email: formData.email,
          message: formData.message,
          contact: formData.phone.contact,
          createdAt: new Date(),
          countryCode: formData.phone.country,
          subject: formData.subject,
        }),
      });

      if (!resp.ok) {
        throw new Error("Email submission failed");
      }

      setFormData(initialFormData);
      setPhoneError(false);

      addToast({
        title: "Form Successfully submitted",
        color: "success",
      });
    } catch (err) {
      console.error("Contact form submission failed:", err);

      addToast({
        title: "Something went wrong",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full grid grid-cols-1 lg:grid-cols-2 gap-x-7 gap-y-4"
    >
      {/* First Name */}
      <div className="w-full col-span-2 lg:col-span-1">
        <label
          htmlFor="contact-first-name"
          className="text-dimondra-black font-[500]"
        >
          First Name
          <Input
            id="contact-first-name"
            isRequired
            value={formData.firstName}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                firstName: e.target.value,
              }))
            }
            className="w-full mt-[.4rem]"
            placeholder="First name"
            name="firstName"
            classNames={{
              inputWrapper: [
                "border bg-dimondra-teal/5 border-dimondra-gray/30",
              ],
              input: [""],
            }}
            size="lg"
          />
        </label>
      </div>

      {/* Last Name */}
      <div className="w-full col-span-2 lg:col-span-1">
        <label
          htmlFor="contact-last-name"
          className="text-dimondra-black font-[500]"
        >
          Last Name
          <Input
            id="contact-last-name"
            isRequired
            value={formData.lastName}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                lastName: e.target.value,
              }))
            }
            className="w-full mt-[.4rem]"
            placeholder="Last name"
            name="lastName"
            classNames={{
              inputWrapper: [
                "border bg-dimondra-teal/5 border-dimondra-gray/30",
              ],
              input: [""],
            }}
            size="lg"
          />
        </label>
      </div>

      {/* Phone */}
      <div className="w-full col-span-2">
        <label htmlFor="tempInput" className="text-dimondra-black font-[500]">
          Phone
          <input
            className="hidden"
            id="tempInput"
            aria-hidden="true"
            tabIndex={-1}
          />
          <PhoneInput
            bgColor="!border bg-dimondra-teal/5 border-dimondra-gray/30"
            phoneError={phoneError}
            placeholder="50 123 4567"
            className="mt-[.4rem]"
            onChange={(value) => {
              setFormData((prev) => ({
                ...prev,
                phone: {
                  ...prev.phone,
                  contact: value,
                },
              }));

              setPhoneError(false);
            }}
            onCountryChange={(value) => {
              if (value) {
                setFormData((prev) => ({
                  ...prev,
                  phone: {
                    ...prev.phone,
                    country: value,
                  },
                }));
              }
            }}
            value={formData.phone.contact}
          />
          {phoneError && (
            <span className="text-xs pl-1 text-danger">
              Please fill this field
            </span>
          )}
        </label>
      </div>

      {/* Email */}
      <div className="w-full col-span-2">
        <label
          htmlFor="contact-email"
          className="text-dimondra-black font-[500]"
        >
          Email
          <Input
            id="contact-email"
            isRequired
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
            classNames={{
              inputWrapper: [
                "border bg-dimondra-teal/5 border-dimondra-gray/30",
              ],
              input: ["py-2"],
            }}
            className="w-full mt-[.4rem]"
            placeholder="name@company.com"
            name="email"
            size="lg"
          />
        </label>
      </div>

      {/* Subject */}
      <div className="w-full col-span-2">
        <label className="text-dimondra-black font-[500]">
          Subject
          <Select
            id="subject"
            className="mt-[.4rem]"
            classNames={{
              trigger: "border bg-dimondra-teal/5 border-dimondra-gray/30",
            }}
            size="lg"
            label=""
            color="default"
            placeholder="Select a subject"
            selectedKeys={formData.subject ? [formData.subject] : []}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                subject: e.target.value,
              }))
            }
          >
            {servicesList.map((service) => (
              <SelectItem key={service}>{service}</SelectItem>
            ))}
          </Select>
        </label>
      </div>

      {/* Message */}
      <div className="w-full col-span-2">
        <label
          htmlFor="contact-message"
          className="text-dimondra-black font-[500]"
        >
          Message
          <Textarea
            id="contact-message"
            isRequired
            value={formData.message}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                message: e.target.value,
              }))
            }
            className="w-full mt-[.4rem]"
            maxRows={13}
            minRows={5}
            placeholder="How can we help?"
            name="message"
            size="lg"
            classNames={{
              inputWrapper: [
                "border bg-dimondra-teal/5 border-dimondra-gray/30",
              ],
            }}
          />
        </label>
      </div>

      {/* Terms */}
      <div className="col-span-2">
        <div className="flex items-center space-x-2">
          <Checkbox id="terms" required aria-label="Accept terms and conditions" />

          <label
            htmlFor="terms"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Accept terms and conditions
          </label>
        </div>

        {/* Submit */}
        <AnimatePresence mode="wait">
          <button
            type="submit"
            disabled={loading}
            className="mt-7 flex items-center rounded-full group pl-1 pr-5 py-1 text-dimondra-black hover:bg-dimondra-teal hover:border-slate-300/0 transition-all duration-300 border border-dimondra-gray"
          >
            <motion.span className="size-11 flex justify-center items-center mr-3 bg-black group-hover:bg-white text-dimondra-white rounded-full">
              {!loading ? (
                <motion.span
                  key="arrow"
                  initial={{ rotate: 0 }}
                  exit={{ rotate: 180 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowRight className="group-hover:-rotate-45 transition-all group-hover:text-dimondra-black duration-300" />
                </motion.span>
              ) : (
                <motion.span
                  key="spinner"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 0.4,
                    duration: 0.3,
                  }}
                >
                  <Spinner color="default" variant="gradient" size="sm" />
                </motion.span>
              )}
            </motion.span>

            {!loading ? (
              <span className="inline-block align-middle group-hover:text-dimondra-white">
                Get a Solution
              </span>
            ) : (
              <span className="inline-block align-middle group-hover:text-dimondra-white">
                Submitting
              </span>
            )}
          </button>
        </AnimatePresence>
      </div>
    </form>
  );
};

export default ContactForm;
