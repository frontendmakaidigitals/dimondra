"use client";

import { useState, type FormEvent } from "react";

import { Input, Textarea, Select, SelectItem } from "@heroui/react";
import { ArrowRight } from "lucide-react";

import { PhoneInput } from "../app_chunks/phone-input";

import { getFirestore, collection, addDoc } from "firebase/firestore";

import { motion, AnimatePresence } from "framer-motion";
import { Spinner } from "@heroui/spinner";
import { addToast } from "@heroui/toast";

interface FormDataState {
  name: string;
  email: string;
  phone: {
    country: string;
    contact: string;
  };
  message: string;
  subject: string;
}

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

const initialFormData: FormDataState = {
  name: "",
  email: "",
  phone: {
    country: "",
    contact: "",
  },
  message: "",
  subject: "",
};

const HomeFormClient = () => {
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

    try {
      const db = getFirestore();
      const contactRef = collection(db, "contact");

      const resp = await fetch("/api/email", {
        method: "POST",
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          contact: formData.phone.contact,
          createdAt: new Date(),
          countryCode: formData.phone.country,
          subject: formData.subject,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!resp.ok) {
        throw new Error("Failed to submit contact form");
      }

      await addDoc(contactRef, {
        name: formData.name,
        email: formData.email,
        countryCode: formData.phone.country,
        contact: formData.phone.contact,
        message: formData.message,
        subject: formData.subject,
        createdAt: new Date(),
      });

      setFormData(initialFormData);
      setPhoneError(false);

      addToast({
        title: "Form Successfully submitted",
        color: "success",
      });
    } catch (err) {
      console.error("Upload failed:", err);

      addToast({
        title: "Something went wrong",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="bg-dimondra-black border border-slate-400 p-7 rounded-3xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name */}
          <div>
            <label
              htmlFor="home-name"
              className="text-dimondra-white font-rubik text-lg font-[500]"
            >
              Name
              <Input
                id="home-name"
                isRequired
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    name: e.target.value,
                  }))
                }
                className="w-full mt-[.4rem]"
                placeholder="John wick"
                name="name"
                classNames={{
                  inputWrapper: ["bg-dimondra-white"],
                }}
                size="lg"
              />
            </label>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="home-email"
              className="text-dimondra-white font-rubik font-[500] text-lg"
            >
              Email
              <Input
                id="home-email"
                isRequired
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                className="w-full mt-[.4rem]"
                placeholder="junior@heroui.com"
                name="email"
                classNames={{
                  inputWrapper: ["bg-dimondra-white"],
                  input: ["py-2"],
                }}
                size="lg"
              />
            </label>
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="tempInput"
              className="text-dimondra-white font-rubik font-[500] text-lg"
            >
              Phone
              <input
                className="hidden"
                id="tempInput"
                aria-hidden="true"
                tabIndex={-1}
              />
              <PhoneInput
                phoneError={phoneError}
                placeholder="+123 456 789"
                className="mt-[.4rem] text-dimondra-black"
                bgColor="bg-dimondra-white"
                color="text-red-500"
                value={formData.phone.contact}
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
              />
              {phoneError && (
                <span className="text-xs pl-1 text-danger">
                  Please fill this field
                </span>
              )}
            </label>
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="subject"
              className="text-dimondra-white font-rubik font-[500] text-lg"
            >
              Subject
              <Select
                id="subject"
                className="mt-[.4rem]"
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
          <div>
            <label
              htmlFor="home-message"
              className="text-dimondra-white font-rubik font-[500] text-lg"
            >
              Message
              <Textarea
                id="home-message"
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
                placeholder="Enter your description"
                name="message"
                size="lg"
                classNames={{
                  inputWrapper: ["bg-dimondra-white"],
                }}
              />
            </label>
          </div>

          {/* Submit Button */}
          <AnimatePresence mode="wait">
            <button
              type="submit"
              disabled={loading}
              className="mt-7 flex items-center rounded-full group pl-1 pr-5 py-1 text-dimondra-white hover:bg-dimondra-teal hover:border-slate-300/0 transition-all duration-300 border border-dimondra-gray"
            >
              <motion.span className="size-11 flex justify-center items-center mr-3 bg-white group-hover:bg-black text-dimondra-black rounded-full">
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
                    <ArrowRight className="group-hover:-rotate-45 transition-all group-hover:text-dimondra-white duration-300" />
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
                <span className="inline-block align-middle group-hover:text-dimondra-black">
                  Get a Solution
                </span>
              ) : (
                <span className="inline-block align-middle group-hover:text-dimondra-black">
                  Submitting
                </span>
              )}
            </button>
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
};

export default HomeFormClient;
