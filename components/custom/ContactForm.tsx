"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const services = [
  "Concept & Research",
  "2D Pattern Development",
  "CLO 3D Design & Rendering",
  "Production Handoff",
  "Styling",
  "Merchandising / Branding",
  "Animation",
  "Video Editing",
  "E-Invite",
  "Procreate",
  "Learning Software",
  "Marketing",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [serviceRequired, setServiceRequired] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const resetForm = () => {
    setName("");
    setEmail("");
    setContactNumber("");
    setServiceRequired("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, contactNumber, serviceRequired }),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setStatus("success");
      resetForm();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      <div className="space-y-2">
        <label htmlFor="cf-name" className="text-text-heading text-sm font-medium sm:text-base">
          Name
        </label>
        <Input
          id="cf-name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="focus:border-primary focus:ring-primary w-full border-gray-200 h-10 sm:h-11"
          autoComplete="name"
          required
          aria-required="true"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="cf-email" className="text-text-heading text-sm font-medium sm:text-base">
          Email
        </label>
        <Input
          id="cf-email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="focus:border-primary focus:ring-primary w-full border-gray-200 h-10 sm:h-11"
          autoComplete="email"
          inputMode="email"
          required
          aria-required="true"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="cf-phone" className="text-text-heading text-sm font-medium sm:text-base">
          Contact Number
        </label>
        <Input
          id="cf-phone"
          type="tel"
          placeholder="Enter your contact number"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
          className="focus:border-primary focus:ring-primary w-full border-gray-200 h-10 sm:h-11"
          autoComplete="tel"
          inputMode="tel"
          aria-required="true"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="cf-service" className="text-text-heading text-sm font-medium sm:text-base">
          Service Required
        </label>
        <Select
          value={serviceRequired}
          onValueChange={setServiceRequired}
          required
        >
          <SelectTrigger className="w-full border-gray-200 h-10 sm:h-11">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => (
              <SelectItem key={service} value={service}>
                {service}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="bg-primary hover:bg-primary/90 w-full py-3 sm:py-4 font-medium text-white text-sm sm:text-base disabled:opacity-60"
        aria-label="Submit contact form"
      >
        {status === "submitting" ? "Submitting..." : "Submit"}
      </Button>

      {status === "success" && (
        <p className="text-green-600 text-sm text-center">
          Thank you! We&apos;ll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm text-center">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}

export default ContactForm;
