"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  UserRound,
  Send,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { motion, useReducedMotion } from "motion/react";

const ContactClientPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const reduceMotion = Boolean(useReducedMotion());

  const sectionAnimation = {
    initial: reduceMotion ? false : { opacity: 0, y: 32 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  const cardAnimation = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: 1,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const onSubmit = (data) => {
    const phoneNumber = "917814565015";

    const message = `
New Contact Form Message:

Name: ${data.name}
Email: ${data.email}
Message: ${data.message}
    `;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank");
    reset();
  };

  return (
    <main className="w-full overflow-hidden bg-white">
      {/* Hero Section */}
      <motion.section
        {...sectionAnimation}
        className="bg-white px-5 pb-14 pt-16 text-center sm:px-8 sm:pb-16 sm:pt-20 lg:px-10 lg:pb-20 lg:pt-24"
      >
        <div className="group/hero mx-auto w-full max-w-[720px]">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#c7d5ff] bg-[#eef2ff] px-4 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#aebff0] hover:bg-[#e8edff] hover:shadow-[0_5px_14px_rgba(73,108,191,0.09)]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#496cbf] transition-transform duration-300 group-hover/hero:scale-125" />
            <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.025em] text-[#345bb4] sm:text-[11px]">
              Contact
            </span>
          </div>

          <h1 className="font-['Plus_Jakarta_Sans'] text-[36px] font-bold leading-[1.2] tracking-[-0.045em] text-[#182238] transition-colors duration-300 sm:text-[44px] lg:text-[52px]">
            Get in{" "}
            <span className="text-[#496cbf] transition-colors duration-300 group-hover/hero:text-[#385AA8]">
              Touch
            </span>{" "}
            with Me
          </h1>

          <div className="mx-auto mt-5 h-[3px] w-14 rounded-full bg-[#e2e8f0] transition-all duration-300 group-hover/hero:w-20 group-hover/hero:bg-[#496cbf]" />

          <p className="mx-auto mt-6 max-w-[650px] font-['Inter'] text-[15px] font-normal leading-[1.6] text-[#647795] sm:text-[16px]">
            Whether it's a freelance project, full-time collaboration, or a
            quick question about development, I'd love to hear from you. Fill
            out the form below or reach out via social links.
          </p>
        </div>
      </motion.section>

      {/* Contact Form and Details Section */}
      <section className="border-y border-[#e5ebf4] bg-[#f7f9fc] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {/* Contact Form */}
          <motion.form
            {...cardAnimation(0)}
            onSubmit={handleSubmit(onSubmit)}
            className="group/form relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e1e8f3] bg-white p-6 shadow-[0_4px_18px_rgba(24,34,56,0.045)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[#c7d5ff] hover:shadow-[0_12px_30px_rgba(24,34,56,0.08)] sm:p-7"
          >
            <div className="absolute left-0 top-0 h-[3px] w-0 rounded-r-full bg-[#496cbf] transition-all duration-500 group-hover/form:w-full" />

            <h2 className="mb-6 text-center font-['Plus_Jakarta_Sans'] text-[22px] font-bold leading-[1.3] tracking-[-0.035em] text-[#182238] sm:text-[25px]">
              Get in{" "}
              <span className="text-[#496cbf] transition-colors duration-300 group-hover/form:text-[#385AA8]">
                Touch
              </span>
            </h2>

            <div className="flex flex-1 flex-col gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-['Inter'] text-[12px] font-semibold text-[#182238] transition-colors duration-200 sm:text-[13px]"
                >
                  Full Name <span className="text-[#496cbf]">*</span>
                </label>

                <div className="group/input relative">
                  <UserRound
                    size={15}
                    strokeWidth={1.8}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a8bce9] transition-all duration-300 group-focus-within/input:scale-110 group-focus-within/input:text-[#496cbf]"
                  />
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Full Name"
                    {...register("name", { required: true })}
                    className="h-[44px] w-full rounded-lg border border-[#e1e8f3] bg-white pl-9 pr-3 font-['Inter'] text-[13px] text-[#182238] outline-none transition-all duration-300 placeholder:text-[#9aafd2] hover:border-[#c7d5ff] focus:border-[#496cbf] focus:ring-2 focus:ring-[#496cbf]/10 sm:text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-['Inter'] text-[12px] font-semibold text-[#182238] transition-colors duration-200 sm:text-[13px]"
                >
                  Email Address <span className="text-[#496cbf]">*</span>
                </label>

                <div className="group/input relative">
                  <Mail
                    size={15}
                    strokeWidth={1.8}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a8bce9] transition-all duration-300 group-focus-within/input:scale-110 group-focus-within/input:text-[#496cbf]"
                  />
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Email Address"
                    {...register("email", { required: true })}
                    className="h-[44px] w-full rounded-lg border border-[#e1e8f3] bg-white pl-9 pr-3 font-['Inter'] text-[13px] text-[#182238] outline-none transition-all duration-300 placeholder:text-[#9aafd2] hover:border-[#c7d5ff] focus:border-[#496cbf] focus:ring-2 focus:ring-[#496cbf]/10 sm:text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-['Inter'] text-[12px] font-semibold text-[#182238] transition-colors duration-200 sm:text-[13px]"
                >
                  Your Message <span className="text-[#496cbf]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Your Message"
                  {...register("message", { required: true })}
                  className="min-h-[130px] w-full resize-none rounded-lg border border-[#e1e8f3] bg-white px-3 py-3 font-['Inter'] text-[13px] leading-6 text-[#182238] outline-none transition-all duration-300 placeholder:text-[#9aafd2] hover:border-[#c7d5ff] focus:border-[#496cbf] focus:ring-2 focus:ring-[#496cbf]/10 sm:text-[14px]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#496cbf] px-5 font-['Inter'] text-[14px] font-semibold text-white shadow-[0_5px_14px_rgba(73,108,191,0.18)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#385AA8] hover:shadow-[0_9px_22px_rgba(73,108,191,0.25)] active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Send
                  size={15}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover/form:translate-x-0.5"
                />
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </motion.form>

          {/* Contact Details */}
          <motion.div
            {...cardAnimation(0.15)}
            className="group/details relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e1e8f3] bg-white p-6 shadow-[0_4px_18px_rgba(24,34,56,0.045)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[#c7d5ff] hover:shadow-[0_12px_30px_rgba(24,34,56,0.08)] sm:p-7"
          >
            <div className="absolute left-0 top-0 h-[3px] w-0 rounded-r-full bg-[#496cbf] transition-all duration-500 group-hover/details:w-full" />

            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-[22px] font-bold leading-[1.3] tracking-[-0.035em] text-[#182238] sm:text-[25px]">
                Get in{" "}
                <span className="text-[#496cbf] transition-colors duration-300 group-hover/details:text-[#385AA8]">
                  Touch
                </span>
              </h2>

              <div className="mb-5 mt-2 h-[3px] w-10 rounded-full bg-[#e1e8f3] transition-all duration-300 group-hover/details:w-16 group-hover/details:bg-[#496cbf]" />

              <p className="mb-6 font-['Inter'] text-[14px] leading-[1.7] text-[#647795] sm:text-[15px]">
                Reach out via email, phone, or social media. I'm always open to
                discuss projects, collaboration, or career opportunities.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:batraofficial.02@gmail.com"
                className="group/contact flex min-h-[65px] items-center gap-3 rounded-[10px] border border-[#e1e8f3] bg-[#f7f9fc] px-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#c7d5ff] hover:bg-[#f1f4ff] hover:shadow-[0_5px_14px_rgba(73,108,191,0.07)]"
              >
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg border border-[#c7d5ff] bg-[#eef2ff] text-[#496cbf] transition-all duration-300 group-hover/contact:scale-105 group-hover/contact:border-[#496cbf] group-hover/contact:bg-[#496cbf] group-hover/contact:text-white">
                  <Mail size={17} strokeWidth={1.8} />
                </span>

                <span className="flex min-w-0 flex-col gap-1">
                  <span className="font-['Inter'] text-[12px] font-semibold text-[#496cbf] transition-colors duration-300">
                    Email
                  </span>
                  <span className="break-all font-['Inter'] text-[13px] text-[#647795] transition-colors duration-300 group-hover/contact:text-[#182238]">
                    batraofficial.02@gmail.com
                  </span>
                </span>
              </a>

              <a
                href="tel:+917814565015"
                className="group/contact flex min-h-[65px] items-center gap-3 rounded-[10px] border border-[#e1e8f3] bg-[#f7f9fc] px-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#c7d5ff] hover:bg-[#f1f4ff] hover:shadow-[0_5px_14px_rgba(73,108,191,0.07)]"
              >
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg border border-[#c7d5ff] bg-[#eef2ff] text-[#496cbf] transition-all duration-300 group-hover/contact:scale-105 group-hover/contact:border-[#496cbf] group-hover/contact:bg-[#496cbf] group-hover/contact:text-white">
                  <Phone size={17} strokeWidth={1.8} />
                </span>

                <span className="flex flex-col gap-1">
                  <span className="font-['Inter'] text-[12px] font-semibold text-[#496cbf]">
                    Phone
                  </span>
                  <span className="font-['Inter'] text-[13px] text-[#647795] transition-colors duration-300 group-hover/contact:text-[#182238]">
                    +91 7814565015
                  </span>
                </span>
              </a>

              <div className="group/contact flex min-h-[65px] items-center gap-3 rounded-[10px] border border-[#e1e8f3] bg-[#f7f9fc] px-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#c7d5ff] hover:bg-[#f1f4ff] hover:shadow-[0_5px_14px_rgba(73,108,191,0.07)]">
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-lg border border-[#c7d5ff] bg-[#eef2ff] text-[#496cbf] transition-all duration-300 group-hover/contact:scale-105 group-hover/contact:border-[#496cbf] group-hover/contact:bg-[#496cbf] group-hover/contact:text-white">
                  <MapPin size={17} strokeWidth={1.8} />
                </span>

                <span className="flex flex-col gap-1">
                  <span className="font-['Inter'] text-[12px] font-semibold text-[#496cbf]">
                    Location
                  </span>
                  <span className="font-['Inter'] text-[13px] text-[#647795] transition-colors duration-300 group-hover/contact:text-[#182238]">
                    Nabha, Punjab, India
                  </span>
                </span>
              </div>
            </div>

            <div className="mb-3 mt-6 flex items-center gap-2">
              <span className="h-px flex-1 bg-[#e1e8f3] transition-colors duration-300 group-hover/details:bg-[#c7d5ff]" />
              <span className="px-1 font-['JetBrains_Mono'] text-[10px] text-[#9aafd2] transition-colors duration-300 group-hover/details:text-[#496cbf]">
                Connect
              </span>
              <span className="h-px flex-1 bg-[#e1e8f3] transition-colors duration-300 group-hover/details:bg-[#c7d5ff]" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="https://github.com/tanya-batra"
                target="_blank"
                rel="noopener noreferrer"
                className="group/social inline-flex h-[38px] items-center gap-2 rounded-lg border border-[#e1e8f3] bg-[#f7f9fc] px-3 font-['Inter'] text-[12px] font-semibold text-[#496cbf] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#496cbf] hover:bg-[#eef2ff] hover:shadow-[0_4px_12px_rgba(73,108,191,0.1)]"
              >
                <Github
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover/social:rotate-[-8deg] group-hover/social:scale-110"
                />
                GitHub
              </Link>

              <Link
                href="https://www.linkedin.com/in/tanyabatra7814"
                target="_blank"
                rel="noopener noreferrer"
                className="group/social inline-flex h-[38px] items-center gap-2 rounded-lg border border-[#e1e8f3] bg-[#f7f9fc] px-3 font-['Inter'] text-[12px] font-semibold text-[#496cbf] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#496cbf] hover:bg-[#eef2ff] hover:shadow-[0_4px_12px_rgba(73,108,191,0.1)]"
              >
                <Linkedin
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover/social:scale-110"
                />
                LinkedIn
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collaboration CTA Section */}
      <motion.section
        {...sectionAnimation}
        className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      >
        <div className="group/cta relative mx-auto flex w-full max-w-[760px] flex-col items-center overflow-hidden rounded-[13px] border border-[#C7D2FE] bg-[#F8FAFF] px-6 py-10 text-center shadow-[0_4px_18px_rgba(24,34,56,0.025)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[#aebff0] hover:shadow-[0_14px_32px_rgba(73,108,191,0.09)] sm:px-10 sm:py-12 lg:min-h-[362px] lg:justify-center lg:px-14 lg:py-14">
          <div className="absolute left-0 top-0 h-[3px] w-0 rounded-r-full bg-[#496cbf] transition-all duration-500 group-hover/cta:w-full" />

          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#c7d5ff] bg-[#eef2ff] px-4 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#aebff0] hover:shadow-[0_5px_14px_rgba(73,108,191,0.08)]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#496cbf] transition-transform duration-300 group-hover/cta:scale-125" />
            <span className="font-['JetBrains_Mono'] text-[10px] font-medium uppercase tracking-[0.025em] text-[#345bb4] sm:text-[11px]">
              Let's Collaborate
            </span>
          </div>

          <h2 className="max-w-[550px] font-['Plus_Jakarta_Sans'] text-[28px] font-bold leading-[1.25] tracking-[-0.04em] text-[#182238] sm:text-[34px] lg:text-[38px]">
            Let's Build{" "}
            <span className="text-[#496cbf] transition-colors duration-300 group-hover/cta:text-[#385AA8]">
              Something
            </span>{" "}
            Together
          </h2>

          <div className="mb-5 mt-5 h-[3px] w-14 rounded-full bg-[#e2e8f0] transition-all duration-300 group-hover/cta:w-20 group-hover/cta:bg-[#496cbf]" />

          <p className="mb-8 max-w-[570px] font-['Inter'] text-[14px] font-normal leading-[1.7] text-[#647795] sm:text-[15px]">
            I'm open to freelance or full-time projects where we can create
            modern, scalable, and production-ready web applications.
          </p>

          <Link
            href="mailto:batraofficial.02@gmail.com"
            className="group/button inline-flex min-h-[48px] items-center justify-center gap-[10px] rounded-[8px] bg-[#496CBF] px-7 py-3 font-['Inter'] text-[14px] font-semibold text-white shadow-[0_5px_14px_rgba(73,108,191,0.18)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:gap-3 hover:bg-[#385AA8] hover:shadow-[0_9px_22px_rgba(73,108,191,0.25)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#496CBF]/20"
          >
            Contact Me
            <Mail
              size={16}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover/button:rotate-[-8deg] group-hover/button:scale-110"
            />
          </Link>
        </div>
      </motion.section>
    </main>
  );
};

export default ContactClientPage;
