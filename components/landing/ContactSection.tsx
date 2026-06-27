"use client";

import "@/lib/GSAPAnimations";
import { SectionHeading } from "@/components/custom/SectionHeading";
import ContactForm from "@/components/custom/ContactForm";
import { InteractiveGridPattern } from "@/components/magicui/interactive-grid-pattern";
import { cn } from "@/lib/utils";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

function ContactUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (headingRef.current) {
      gsap.effects.fadeUpOnScroll(headingRef.current, {
        start: "top 80%",
        duration: 0.8,
        markers: false,
      });
    }

    if (formRef.current) {
      gsap.effects.staggerFadeUpOnScroll(formRef.current, {
        start: "top 85%",
        duration: 0.5,
        yOffset: 40,
        ease: "sine.out",
        once: true,
        stagger: 0.15,
        childSelector: "form > *",
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16"
        aria-labelledby="contact-heading"
        role="region"
        itemScope
        itemType="https://schema.org/ContactPage"
      >
        <SectionHeading
          ref={headingRef}
          badge=""
          heading="Let's Build Your Collection"
          description="Tell us about your project — from single styles to full collections, we'll bring your designs to life."
          size="md"
          align="center"
          as="h2"
          id="contact-heading"
          className="mb-6 sm:mb-8 md:mb-8"
          showDescriptionToScreenReaders={true}
        />

        <div className="relative w-full">
          <div
            style={{
              backgroundImage: `url(https://pbs.twimg.com/media/GqMIQdAXgAA_C4K?format=jpg&name=4096x4096)`,
            }}
            className="bg-background relative flex h-[600px] w-full flex-col items-center justify-center overflow-hidden bg-cover opacity-85 sm:h-[600px] lg:h-[700px]"
          >
            <InteractiveGridPattern
              className={cn(
                "[mask-image:radial-gradient(400px_circle_at_center,white,transparent)]",
                "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
              )}
            />

            <div className="relative z-10 mx-auto max-w-md px-4 sm:px-6 lg:px-8 w-full">
              <div
                ref={formRef}
                className="space-y-4 sm:space-y-5 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-6 sm:p-8"
              >
                <h3 id="contact-form-title" className="sr-only">
                  Contact us form
                </h3>
                <p id="contact-form-description" className="sr-only">
                  Use this form to contact Veragya. Tell us about your project scope, timeline, and
                  the types of services you need.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactUs;
