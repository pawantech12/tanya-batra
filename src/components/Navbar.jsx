"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, FileText, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const revealTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

const menuVariants = {
  closed: {
    opacity: 0,
    height: 0,
    y: -8,
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  open: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: {
      height: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
      opacity: {
        duration: 0.25,
      },
      y: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  },
};

const navContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.08,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.025,
      staggerDirection: -1,
    },
  },
};

const navItemVariants = {
  hidden: {
    opacity: 0,
    x: -10,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: {
      duration: 0.15,
    },
  },
};

const actionVariants = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      delay: 0.12,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: 5,
    transition: {
      duration: 0.12,
    },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white transition-shadow duration-300 hover:shadow-[0_4px_18px_rgba(24,34,56,0.035)]">
      {/* Desktop and Mobile Header */}
      <div className="mx-auto flex h-[79px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-0">
        {/* Logo Reveal */}
        <div className="relative shrink-0 overflow-hidden">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="group flex shrink-0 items-center"
            >
              <Image
                src="/logo.png"
                alt="Tanya Batra portfolio logo"
                width={190}
                height={48}
                priority
                className="h-12 w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.025]"
              />
            </Link>
          </motion.div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-[37px] md:flex">
          {navLinks.map((link, index) => {
            const active = pathname === link.href;

            return (
              <motion.div
                key={link.name}
                className="relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + index * 0.09,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={link.href}
                  className={`group relative flex h-[79px] items-center text-[14px] font-medium transition-colors duration-300 ${
                    active
                      ? "text-[#496CBF]"
                      : "text-[#596B8A] hover:text-[#496CBF]"
                  }`}
                >
                  {link.name}

                  {/* Animated Navigation Indicator */}
                  <span
                    className={`absolute bottom-[27px] left-0 h-[2px] rounded-full bg-[#496CBF] transition-all duration-300 ease-out ${
                      active
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{
              ...revealTransition,
              delay: 0.65,
            }}
          >
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-[#DFE6F1] bg-white px-[17px] text-[14px] font-medium text-[#182238] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:border-[#496CBF] hover:bg-[#F7F9FD] hover:shadow-[0_5px_14px_rgba(73,108,191,0.10)] active:translate-y-0"
            >
              <FileText
                size={15}
                className="text-[#496CBF] transition-transform duration-300 group-hover:scale-110"
              />
              Resume
            </Link>
          </motion.div>

          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{
              ...revealTransition,
              delay: 0.78,
            }}
          >
            <Link
              href="/contact"
              className="group inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-[#496CBF] px-[22px] text-[14px] font-semibold text-white shadow-[0_2px_5px_rgba(73,108,191,0.12)] transition-all duration-300 ease-out hover:-translate-y-[2px] hover:bg-[#3D5FAE] hover:shadow-[0_7px_16px_rgba(73,108,191,0.22)] active:translate-y-0 active:shadow-none"
            >
              Let's Work
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-[3px]"
              />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((prev) => !prev)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.35,
          }}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#182238] transition-all duration-300 hover:border-[#C7D2FE] hover:bg-[#F1F4FC] hover:text-[#496CBF] active:scale-95 md:hidden"
        >
          <span className="relative flex h-[21px] w-[21px] items-center justify-center">
            <Menu
              size={21}
              className={`absolute transition-all duration-300 ease-in-out ${
                open
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              size={21}
              className={`absolute transition-all duration-300 ease-in-out ${
                open
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </span>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            aria-hidden={!open}
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="absolute left-0 right-0 top-full overflow-hidden border-b border-[#E2E8F0] bg-white shadow-[0_12px_25px_rgba(15,23,42,0.06)] md:hidden"
          >
            <div className="px-5 pb-6 pt-3">
              <motion.nav
                className="flex flex-col"
                variants={navContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {navLinks.map((link) => {
                  const active = pathname === link.href;

                  return (
                    <motion.div key={link.name} variants={navItemVariants}>
                      <Link
                        href={link.href}
                        tabIndex={open ? 0 : -1}
                        onClick={() => setOpen(false)}
                        className={`group flex items-center justify-between border-b border-[#F0F3F8] py-4 text-[14px] font-medium transition-all duration-200 hover:pl-2 hover:text-[#496CBF] ${
                          active ? "text-[#496CBF]" : "text-[#596B8A]"
                        }`}
                      >
                        {link.name}

                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#496CBF] transition-transform duration-300 group-hover:scale-125" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.nav>

              <motion.div
                className="mt-5 grid grid-cols-2 gap-3"
                variants={actionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="group flex h-11 items-center justify-center gap-2 rounded-lg border border-[#DFE6F1] text-[13px] font-medium text-[#182238] transition-all duration-300 hover:-translate-y-[2px] hover:border-[#496CBF] hover:bg-[#F7F9FD] hover:shadow-[0_5px_12px_rgba(73,108,191,0.08)] active:translate-y-0"
                >
                  <FileText
                    size={15}
                    className="text-[#496CBF] transition-transform duration-300 group-hover:scale-110"
                  />
                  Resume
                </Link>

                <Link
                  href="/contact"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="group flex h-11 items-center justify-center gap-2 rounded-lg bg-[#496CBF] text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-[2px] hover:bg-[#3D5FAE] hover:shadow-[0_6px_14px_rgba(73,108,191,0.20)] active:translate-y-0"
                >
                  Let's Work
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-[3px]"
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
