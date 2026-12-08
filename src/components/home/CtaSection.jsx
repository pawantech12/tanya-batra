"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { ArrowRight, FileText, LayoutGrid } from "lucide-react";

// ---------------------------------------------
// Animation variants
// ---------------------------------------------

const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeDownVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeLeftVariants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRightVariants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const statVariants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ---------------------------------------------
// Main CTA section
// ---------------------------------------------

const CtaSection = () => {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = Boolean(shouldReduceMotion);

  const animationState = reduceMotion
    ? "visible"
    : isInView
      ? "visible"
      : "hidden";

  return (
    <motion.section
      ref={sectionRef}
      aria-labelledby="cta-heading"
      initial={reduceMotion ? false : "hidden"}
      animate={animationState}
      variants={sectionVariants}
      className="relative overflow-hidden bg-[#F8FAFC] px-5 pb-[96px] pt-[96px] sm:px-8 sm:pt-[100px] lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Section heading */}
        <motion.div
          variants={staggerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate={animationState}
          className="mx-auto max-w-[760px] text-center"
        >
          <motion.div
            variants={reduceMotion ? {} : fadeDownVariants}
            className="group flex items-center justify-center gap-[10px]"
          >
            <span className="h-[2px] w-[28px] origin-left bg-[#496CBF] transition-all duration-300 group-hover:w-[40px]" />

            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2px] text-[#496CBF] transition-colors duration-300 group-hover:text-[#304F9B]">
              Let's work together
            </span>
          </motion.div>

          <motion.h2
            id="cta-heading"
            variants={reduceMotion ? {} : fadeUpVariants}
            className="mt-[22px] font-heading text-[34px] font-bold leading-[1.2] tracking-[-1.3px] text-[#182238] transition-colors duration-300 sm:text-[44px] lg:text-[52px]"
          >
            Have a project{" "}
            <motion.span
              className="inline-block text-[#496CBF] transition-all duration-300 hover:text-[#304F9B]"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -2,
                    }
              }
            >
              in mind?
            </motion.span>
          </motion.h2>

          <motion.p
            variants={reduceMotion ? {} : fadeUpVariants}
            className="mx-auto mt-[16px] max-w-[590px] font-body text-[15px] leading-[28px] text-[#667A9A] transition-colors duration-300 hover:text-[#526783] sm:text-[17px]"
          >
            Let's discuss how I can help build reliable backend systems,
            scalable applications, and production-ready web solutions.
          </motion.p>
        </motion.div>

        {/* Main CTA card */}
        <motion.div
          variants={reduceMotion ? {} : fadeUpVariants}
          initial={reduceMotion ? false : "hidden"}
          animate={animationState}
          whileHover={
            reduceMotion
              ? undefined
              : {
                  y: -3,
                  transition: {
                    duration: 0.3,
                    ease: "easeOut",
                  },
                }
          }
          className="group relative mt-[56px] overflow-hidden rounded-[20px] border border-[#DFE6F1] bg-white px-6 py-10 shadow-[0_2px_12px_rgba(24,34,56,0.02)] transition-all duration-300 ease-out hover:border-[#C6D4ED] hover:shadow-[0_18px_45px_rgba(24,34,56,0.07)] sm:px-10 sm:py-12 lg:px-[55px] lg:py-[51px]"
        >
          <div className="absolute left-0 top-0 h-[3px] w-0 bg-[#496CBF] transition-all duration-500 ease-out group-hover:w-full" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-[55px]">
            {/* Left content */}
            <motion.div
              variants={staggerVariants}
              initial={reduceMotion ? false : "hidden"}
              animate={animationState}
              className="min-w-0"
            >
              {/* Availability badge */}
              <motion.div
                variants={reduceMotion ? {} : fadeDownVariants}
                className="inline-flex min-h-[29px] items-center gap-[9px] rounded-full border border-[#A7F3C5] bg-[#F0FDF4] px-[12px] py-[5px] transition-all duration-300 hover:border-[#6EE7A0] hover:bg-[#E8FBEF]"
              >
                <span className="relative flex h-[7px] w-[7px] items-center justify-center">
                  {!reduceMotion && (
                    <span className="absolute h-full w-full animate-ping rounded-full bg-[#16B86A] opacity-40" />
                  )}

                  <span className="relative h-[7px] w-[7px] rounded-full bg-[#16B86A]" />
                </span>

                <span className="font-body text-[12px] font-medium text-[#168044] transition-colors duration-300">
                  Currently open to new opportunities
                </span>
              </motion.div>

              {/* Main card heading */}
              <motion.h3
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[18px] max-w-[590px] font-heading text-[27px] font-bold leading-[1.35] tracking-[-0.8px] text-[#182238] transition-colors duration-300 hover:text-[#304F9B] sm:text-[31px]"
              >
                Open for Freelance &amp; Full-Time Opportunities
              </motion.h3>

              {/* Description */}
              <motion.p
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[14px] max-w-[570px] font-body text-[14px] leading-[26px] text-[#667A9A] transition-colors duration-300 hover:text-[#526783] sm:text-[15px]"
              >
                From business applications to production-grade platforms, I
                focus on maintainable code, clean architecture, and reliable
                engineering.
              </motion.p>

              {/* Divider */}
              <motion.div
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[27px] h-px w-full max-w-[560px] origin-left bg-[#DFE6F1] transition-all duration-500 group-hover:bg-[#C6D4ED]"
              />

              {/* Stats */}
              <motion.div
                variants={staggerVariants}
                initial={reduceMotion ? false : "hidden"}
                animate={animationState}
                className="mt-[28px] grid grid-cols-1 gap-y-5 sm:grid-cols-3 sm:gap-0"
              >
                <motion.div
                  variants={reduceMotion ? {} : statVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -3,
                        }
                  }
                  className="group/stat rounded-lg transition-all duration-300 sm:rounded-none sm:border-r sm:border-[#DFE6F1] sm:pr-5"
                >
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.3px] text-[#8CA0C0] transition-colors duration-300 group-hover/stat:text-[#496CBF]">
                    Response Time
                  </p>

                  <p className="mt-[5px] font-body text-[12px] font-semibold text-[#182238] transition-colors duration-300 group-hover/stat:text-[#496CBF] sm:text-[13px]">
                    Within 24 hours
                  </p>
                </motion.div>

                <motion.div
                  variants={reduceMotion ? {} : statVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -3,
                        }
                  }
                  className="group/stat rounded-lg transition-all duration-300 sm:rounded-none sm:border-r sm:border-[#DFE6F1] sm:px-8"
                >
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.3px] text-[#8CA0C0] transition-colors duration-300 group-hover/stat:text-[#496CBF]">
                    Preferred Work
                  </p>

                  <p className="mt-[5px] font-body text-[12px] font-semibold text-[#182238] transition-colors duration-300 group-hover/stat:text-[#496CBF] sm:text-[13px]">
                    Remote &amp; Hybrid
                  </p>
                </motion.div>

                <motion.div
                  variants={reduceMotion ? {} : statVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -3,
                        }
                  }
                  className="group/stat rounded-lg transition-all duration-300 sm:rounded-none sm:pl-8"
                >
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.3px] text-[#8CA0C0] transition-colors duration-300 group-hover/stat:text-[#496CBF]">
                    Engagement
                  </p>

                  <p className="mt-[5px] font-body text-[12px] font-semibold text-[#182238] transition-colors duration-300 group-hover/stat:text-[#496CBF] sm:text-[13px]">
                    Full-time &amp; Freelance
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right content */}
            <motion.div
              variants={staggerVariants}
              initial={reduceMotion ? false : "hidden"}
              animate={animationState}
              className="relative flex min-w-0 flex-col items-center border-t border-[#DFE6F1] pt-9 text-center transition-colors duration-300 group-hover:border-[#C6D4ED] lg:min-h-[160px] lg:justify-center lg:border-l lg:border-t-0 lg:py-0 lg:pl-[55px]"
            >
              <motion.h3
                variants={reduceMotion ? {} : fadeDownVariants}
                className="font-heading text-[19px] font-bold tracking-[-0.4px] text-[#182238] transition-colors duration-300 hover:text-[#496CBF]"
              >
                Ready to get started?
              </motion.h3>

              <motion.p
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[7px] max-w-[310px] font-body text-[13px] leading-[23px] text-[#667A9A] transition-colors duration-300 hover:text-[#526783]"
              >
                Drop me a message and let's talk about your project, role, or
                idea.
              </motion.p>

              {/* Primary CTA */}
              <motion.div
                variants={reduceMotion ? {} : fadeUpVariants}
                className="w-full max-w-[248px]"
              >
                <Link
                  href="/contact"
                  className="group/cta mt-[20px] inline-flex min-h-[54px] w-full items-center justify-center gap-[11px] rounded-[12px] bg-[#496CBF] px-6 font-body text-[14px] font-semibold text-white shadow-[0_4px_12px_rgba(73,108,191,0.12)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:bg-[#3E5FAE] hover:shadow-[0_12px_28px_rgba(73,108,191,0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#496CBF] focus-visible:ring-offset-2"
                >
                  Start a Conversation
                  <ArrowRight
                    size={16}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover/cta:translate-x-1"
                  />
                </Link>
              </motion.div>

              {/* Quick access divider */}
              <motion.div
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[28px] h-px w-full max-w-[280px] bg-[#DFE6F1] transition-all duration-300 group-hover:bg-[#C6D4ED]"
              />

              <motion.p
                variants={reduceMotion ? {} : fadeUpVariants}
                className="mt-[26px] font-mono text-[9px] font-medium uppercase tracking-[0.3px] text-[#8CA0C0] transition-colors duration-300 group-hover:text-[#496CBF]"
              >
                Or Quick Access
              </motion.p>

              {/* Quick links */}
              <motion.div
                variants={staggerVariants}
                initial={reduceMotion ? false : "hidden"}
                animate={animationState}
                className="mt-[13px] flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
              >
                <motion.div
                  variants={reduceMotion ? {} : statVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -2,
                        }
                  }
                >
                  <Link
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/resume inline-flex items-center gap-[8px] font-body text-[13px] font-medium text-[#496CBF] transition-all duration-300 hover:text-[#304F9B]"
                  >
                    <FileText
                      size={14}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover/resume:scale-110"
                    />

                    <span className="transition-colors duration-300">
                      View Resume
                    </span>
                  </Link>
                </motion.div>

                <span className="hidden h-[20px] w-px bg-[#DFE6F1] sm:block" />

                <motion.div
                  variants={reduceMotion ? {} : statVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -2,
                        }
                  }
                >
                  <Link
                    href="/projects"
                    className="group/projects inline-flex items-center gap-[8px] font-body text-[13px] font-medium text-[#667A9A] transition-all duration-300 hover:text-[#496CBF]"
                  >
                    <LayoutGrid
                      size={14}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 group-hover/projects:scale-110"
                    />

                    <span className="transition-colors duration-300">
                      Explore Projects
                    </span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CtaSection;
