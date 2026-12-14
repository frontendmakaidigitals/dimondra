"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/config/firebase";

const services = [
  "HR Management",
  "Recruitment & Staffing",
  "Offshore Staffing",
  "Employer of Record (EOR)",
  "IT & Digital Solutions",
  "Call Center Services",
  "Payroll & Accounting",
  "Legal & Compliance",
  "Something else",
];

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Consultation request form. Submits the same way as the homepage form:
 * emails via /api/email and stores the lead in the Firestore "contact" collection.
 */
const LeadForm = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lead = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      contact: String(data.get("phone") ?? ""),
      countryCode: "",
      subject: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    setStatus("sending");
    try {
      const resp = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, createdAt: new Date() }),
      });
      if (!resp.ok) throw new Error("Failed to send");

      await addDoc(collection(db, "contact"), {
        ...lead,
        createdAt: new Date(),
      });
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Lead form submission failed:", err);
      setStatus("error");
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>Book A Free Consultation</h3>
      <div className="fsub">
        Tell us what you need and an advisor will reach out within one business
        day.
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="bs-name">Full name</label>
          <input
            id="bs-name"
            name="name"
            type="text"
            placeholder="Type full name"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="bs-email">Email address</label>
          <input
            id="bs-email"
            name="email"
            type="email"
            placeholder="Email address"
            required
          />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="bs-phone">Phone number</label>
          <input
            id="bs-phone"
            name="phone"
            type="tel"
            placeholder="Phone number"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="bs-service">Service required</label>
          <select id="bs-service" name="service" defaultValue={services[0]}>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="bs-message">Message</label>
        <textarea
          id="bs-message"
          name="message"
          placeholder="Type your message here..."
        />
      </div>
      <button
        className="btn btn-gold"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      <div className="form-note">
        We typically reply within one business day.
      </div>
      {status === "sent" ? (
        <div className="form-msg ok" role="status">
          Thank you, your request has been received. An advisor will contact you
          within one business day.
        </div>
      ) : null}
      {status === "error" ? (
        <div className="form-msg err" role="alert">
          Something went wrong. Please try again, or call us on +971 56 278
          7553.
        </div>
      ) : null}
    </form>
  );
};

export default LeadForm;
