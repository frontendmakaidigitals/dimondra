"use client";
import React, { useState, FormEvent, useEffect, useRef } from "react";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { ArrowRight, X } from "lucide-react";
import { Select, SelectItem } from "@heroui/react";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { motion } from "motion/react";
import { AnimatePresence } from "framer-motion";
import { Spinner } from "@heroui/spinner";
import { addToast } from "@heroui/toast";

import { PhoneInput } from "../app_chunks/phone-input";
const servicesList = [
  { key: "Staffing Solution", value: "Staffing Solution" },
  { key: "HR Operations", value: "HR Operations" },
  { key: "Virtual Admin Support", value: "Virtual Admin Support" },
  { key: "PRO & Government Services", value: "PRO & Government Services" },
  { key: "Organizational Planning", value: "Organizational Planning" },
  { key: "Talent Management", value: "Talent Management" },
  { key: "Business Management", value: "Business Management" },
  { key: "Legal Management", value: "Legal Management" },
  {
    key: "HR Certifications (aPHRi, PHRi...)",
    value: "HR Certifications (aPHRi, PHRi...)",
  },
  { key: "Career Advisory", value: "Career Advisory" },
  { key: "Call Center Support", value: "Call Center Support" },
  { key: "Facility Management", value: "Facility Management" },
  { key: "IT Support", value: "IT Support" },
  { key: "Digital Services", value: "Digital Services" },
];

const labelClass = "block text-sm font-[500] text-dimondra-black";
const fieldClass = { inputWrapper: ["bg-slate-100"] };

const PopForm = ({
  isOpen,
  setIsOpen,
  services = servicesList,
}: {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** Subject options; defaults to the full service list. */
  services?: { key: string; value: string }[];
}) => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: { country: "", contact: "" },
    message: "",
    subject: "",
  });

  interface formData {
    name: string;
    email: string;
    phone: { country: string; contact: string };
    message: string;
    subject: string;
  }
  const [phoneError, setPhoneError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.phone.contact) {
      setPhoneError(true);

      return;
    }
    setLoading(true);
    const data = new FormData();

    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("countryCode", formData.phone.country);
    data.append("contact", formData.phone.contact);
    data.append("message", formData.message);
    data.append("subject", formData.subject);

    try {
      const db = getFirestore();
      const blogRef = collection(db, "contact");

      await addDoc(blogRef, {
        name: formData.name,
        email: formData.email,
        countryCode: formData.phone.country,
        contact: formData.phone.contact,
        message: formData.message,
        subject: formData.subject,
        createdAt: new Date(),
      });

      await fetch("/api/email", {
        method: "POST",
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          contact: formData.phone.contact,
          subject: formData.subject,
          createdAt: new Date(),
          countryCode: formData.phone.country,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      setLoading(false);
      setIsOpen(false);
      addToast({ title: "Form Sucessfully submitted", color: "success" });
    } catch (err) {
      // eslint-disable-next-line no-console -- keep real errors visible in the logs
      console.error("Upload failed:", err);
      addToast({ title: "Something went wrong", color: "danger" });
      setLoading(false);
    }
  };

  const wrapperRef = useRef<HTMLDivElement>(null);

  // ✳️ Disable scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ✳️ Close on

  return (
    <AnimatePresence mode="wait">
      {isOpen ? (
        <motion.div className=" z-[999] overflow-auto fixed inset-0 w-screen h-screen flex justify-center items-center bg-slate-900/70 ">
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-labelledby="popform-title"
            aria-modal="true"
            className="w-[calc(100%-2rem)] max-w-[820px] max-h-[calc(100dvh-2rem)] overflow-auto bg-dimondra-white grid grid-cols-1 lg:grid-cols-[300px_1fr] rounded-xl relative"
            exit={{ opacity: 0, scale: 0.4, y: 100 }}
            initial={{ opacity: 0, scale: 0.7, y: 100 }}
            role="dialog"
            transition={{ ease: [[0.165, 0.84, 0.44, 1]], duration: 0.6 }}
          >
            <button
              aria-label="Close"
              className="bg-slate-100 hover:bg-red-500 hover:text-dimondra-white transition-colors duration-250 absolute z-10 p-2 cursor-pointer right-3 top-3 rounded-full"
              type="button"
              onClick={() => setIsOpen(false)}
            >
              <X className="size-5" />
            </button>
            <div className="relative hidden lg:block">
              <img
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                src="/services/consultation2.webp"
              />
            </div>

            <div ref={wrapperRef} className="p-5 lg:p-6">
              <h2
                className="text-2xl font-dmSans tracking-tight font-[600] text-dimondra-black pr-10"
                id="popform-title"
              >
                Get in Touch with Us
              </h2>
              <p className="text-sm text-slate-500 mt-1 pr-10">
                Share a few details and our team will contact you.
              </p>

              <div className="mt-4">
                <form onSubmit={(e) => handleSubmit(e)}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className={labelClass} htmlFor="popform-name">
                      Name
                      <Input
                        isRequired
                        autoComplete="name"
                        className="w-full mt-1"
                        classNames={fieldClass}
                        id="popform-name"
                        name="name"
                        placeholder="Your full name"
                        size="md"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </label>
                    <label className={labelClass} htmlFor="popform-email">
                      Email
                      <Input
                        isRequired
                        autoComplete="email"
                        className="w-full mt-1"
                        classNames={fieldClass}
                        id="popform-email"
                        name="email"
                        placeholder="you@example.com"
                        size="md"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </label>
                    <label className={labelClass} htmlFor="tempInput">
                      Phone
                      <input className="hidden" id="tempInput" />
                      <PhoneInput
                        className="mt-1 [&_input]:h-10 [&_button]:h-10"
                        phoneError={phoneError}
                        placeholder="Phone number"
                        value={formData.phone.contact}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            phone: {
                              ...prev.phone,
                              contact: e,
                            },
                          }));
                          setPhoneError(false);
                        }}
                        onCountryChange={(e) => {
                          if (e) {
                            setFormData((prev) => ({
                              ...prev,
                              phone: {
                                ...prev.phone,
                                country: e,
                              },
                            }));
                          }
                        }}
                      />
                      {phoneError ? (
                        <span className="text-xs pl-1 text-danger">
                          Please fill this field
                        </span>
                      ) : null}
                    </label>
                    <div className={labelClass}>
                      Subject
                      <Select
                        aria-label="Subject"
                        className="mt-1"
                        classNames={{ trigger: ["bg-slate-100"] }}
                        color="default"
                        placeholder="Select a subject"
                        selectedKeys={
                          formData.subject ? [formData.subject] : []
                        }
                        size="md"
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            subject: e.target.value,
                          })
                        }
                      >
                        {services.map((service) => (
                          <SelectItem key={service.key}>
                            {service.value}
                          </SelectItem>
                        ))}
                      </Select>
                    </div>
                    <label
                      className={`${labelClass} sm:col-span-2`}
                      htmlFor="popform-message"
                    >
                      Message
                      <Textarea
                        isRequired
                        className="w-full mt-1"
                        classNames={fieldClass}
                        id="popform-message"
                        maxRows={6}
                        minRows={2}
                        name="message"
                        placeholder="How can we help?"
                        size="md"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                      />
                    </label>
                  </div>
                  <AnimatePresence mode="wait">
                    <button
                      className="mt-4 flex items-center rounded-full group pl-1 pr-5 py-1 text-dimondra-black hover:bg-dimondra-teal hover:border-slate-300/0 transition-all duration-300 border border-dimondra-gray"
                      disabled={loading}
                      type="submit"
                    >
                      <motion.span className="size-9 flex justify-center items-center  mr-3 bg-black group-hover:bg-white  text-dimondra-white rounded-full">
                        {!loading ? (
                          <motion.span
                            key="arrow"
                            exit={{ rotate: 180 }}
                            initial={{ rotate: 0 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                          >
                            <ArrowRight className="group-hover:-rotate-45 transition-all group-hover:text-dimondra-black duration-300" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="spinner"
                            animate={{ opacity: 1 }}
                            initial={{ opacity: 0 }}
                            transition={{ delay: 0.4, duration: 0.3 }}
                          >
                            <Spinner
                              color="default"
                              size="sm"
                              variant="gradient"
                            />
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
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default PopForm;
