"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import logo from "./assets/logo.png";
import SantaHat from "./festive/SantaHat";
import { FESTIVE } from "../lib/festive";
import { ButtonLink } from "./ui/Button";
import { contact, primaryNav, serviceNav, socials } from "../lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();

  // Menus remember the path they were opened on, so any navigation closes
  // them without needing an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const dropdownOpen = dropdownPath === pathname;

  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close the services dropdown on outside click / Escape.
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setDropdownPath(null);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownPath(null);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  const servicesActive = serviceNav.some((item) => isActive(pathname, item.href));
  const [hovered, setHovered] = useState<string | null>(null);
  const activeKey = servicesActive
    ? "services"
    : (primaryNav.find((link) => isActive(pathname, link.href))?.href ?? null);
  const pillKey = hovered ?? (dropdownOpen ? "services" : activeKey);
  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <div
        className={`border-b transition-[background-color,border-color] duration-500 ${
          solid
            ? "border-ink/10 bg-paper"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-18 items-center justify-between gap-6 md:h-20">
          <Link href="/" aria-label="WellRanked home" className="relative z-10 shrink-0">
            <Image
              src={logo}
              alt="WellRanked"
              preload
              sizes="170px"
              className="h-auto w-36 md:w-[164px]"
            />
            {FESTIVE && (
              <SantaHat className="absolute -left-[1.5%] -top-[7%] w-[18%]" />
            )}
          </Link>

          {/* Desktop navigation: a single ink pill slides to whatever is hovered, then returns to the current page. */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul
              onMouseLeave={() => setHovered(null)}
              className="flex items-center gap-0.5 rounded-full border border-ink/8 bg-white p-1"
            >
              <li className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls="services-menu"
                  onClick={() => setDropdownPath(dropdownOpen ? null : pathname)}
                  onMouseEnter={() => {
                    setHovered("services");
                    setDropdownPath(pathname);
                  }}
                  onFocus={() => setHovered("services")}
                  className={`relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-300 xl:px-4 ${
                    pillKey === "services" ? "text-white" : "text-ink"
                  }`}
                >
                  {pillKey === "services" && <NavPill />}
                  <span className="relative">Services</span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`relative transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      id="services-menu"
                      initial={{ opacity: 0, y: 10, clipPath: "inset(0 0 100% 0 round 1.5rem)" }}
                      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 1.5rem)" }}
                      exit={{ opacity: 0, y: 6, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.5, ease: EASE }}
                      onMouseLeave={() => setDropdownPath(null)}
                      className="absolute left-0 top-full mt-3 w-[34rem] origin-top-left"
                    >
                      <motion.div
                        initial="hidden"
                        animate="show"
                        variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
                        className="grid grid-cols-2 gap-1 rounded-3xl border border-ink/8 bg-white p-2"
                      >
                        {serviceNav.map((item, i) => (
                          <motion.div
                            key={item.href}
                            variants={{
                              hidden: { opacity: 0, y: 12 },
                              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                            }}
                          >
                            <Link
                              href={item.href}
                              className={`group relative block h-full overflow-hidden rounded-2xl p-4 ${
                                isActive(pathname, item.href) ? "bg-paper" : ""
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                              />
                              <span className="relative flex items-center justify-between font-display text-[1.02rem] font-semibold tracking-[-0.02em] text-ink">
                                <span>
                                  <span className="mr-2 text-xs font-medium tabular-nums text-brand">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  {item.label}
                                </span>
                                <ArrowUpRight
                                  size={16}
                                  aria-hidden="true"
                                  className="-translate-x-2 translate-y-2 text-brand opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                                />
                              </span>
                              <span className="relative mt-1 block text-sm leading-snug text-muted">
                                {item.description}
                              </span>
                            </Link>
                          </motion.div>
                        ))}
                        <motion.div
                          className="col-span-2"
                          variants={{
                            hidden: { opacity: 0, y: 12 },
                            show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
                          }}
                        >
                          <Link
                            href="/growth-audit"
                            className="group flex items-center justify-between rounded-2xl bg-ink px-4 py-3.5 text-sm text-white transition-colors hover:bg-navy"
                          >
                            <span>
                              Not sure where to start?{" "}
                              <span className="text-sky">Get a free Growth Audit</span>
                            </span>
                            <ArrowUpRight
                              size={16}
                              aria-hidden="true"
                              className="transition-transform duration-500 ease-out-expo group-hover:rotate-45"
                            />
                          </Link>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {primaryNav.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => {
                        setHovered(link.href);
                        setDropdownPath(null);
                      }}
                      onFocus={() => setHovered(link.href)}
                      onBlur={() => setHovered(null)}
                      className={`relative block rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-300 xl:px-4 ${
                        pillKey === link.href ? "text-white" : "text-ink"
                      }`}
                    >
                      {pillKey === link.href && <NavPill />}
                      <span className="relative">{link.label}</span>
                      {active && pillKey !== link.href && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <ButtonLink href="/growth-audit" className="whitespace-nowrap">
              Free Growth Audit
            </ButtonLink>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="relative z-10 flex size-11 items-center justify-center rounded-full bg-ink text-white lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-white transition-all duration-300 ${menuOpen ? "top-1.5 rotate-45" : "top-0.5"}`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-white transition-all duration-300 ${menuOpen ? "top-1.5 -rotate-45" : "top-2.5"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-paper md:top-20 lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-6">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-muted">
                Services
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {serviceNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuPath(null)}
                      className={`block h-full rounded-2xl border p-4 font-display text-[1.05rem] font-semibold tracking-[-0.02em] ${
                        isActive(pathname, item.href)
                          ? "border-brand bg-brand text-white"
                          : "border-ink/10 bg-white text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <ul className="mt-8 border-t border-ink/10">
                {[{ label: "Home", href: "/" }, ...primaryNav].map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5, ease: EASE }}
                    className="border-b border-ink/10"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuPath(null)}
                      aria-current={isActive(pathname, link.href) ? "page" : undefined}
                      className={`flex items-center justify-between py-4 font-display text-[1.9rem] font-semibold tracking-[-0.035em] ${
                        isActive(pathname, link.href) ? "text-brand" : "text-ink"
                      }`}
                    >
                      {link.label}
                      <ArrowUpRight size={22} aria-hidden="true" className="text-ink/30" />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-auto pt-10"
              >
                <ButtonLink
                  href="/growth-audit"
                  size="lg"
                  onClick={() => setMenuPath(null)}
                  className="w-full justify-between"
                >
                  Book Your Free Growth Audit
                </ButtonLink>
                <div className="mt-8 grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-muted">Email</p>
                    <a href={`mailto:${contact.email}`} className="mt-1 block font-medium text-ink">
                      {contact.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-muted">Phone</p>
                    <a href={contact.phoneHref} className="mt-1 block font-medium text-ink">
                      {contact.phoneDisplay}
                    </a>
                  </div>
                  <div className="col-span-2 flex gap-5">
                    {socials.map((social) => (
                      <a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink underline decoration-ink/20 underline-offset-4"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Shared ink pill that glides between nav items via a layout animation. */
function NavPill() {
  return (
    <motion.span
      layoutId="nav-pill"
      aria-hidden="true"
      transition={{ duration: 0.5, ease: EASE }}
      className="absolute inset-0 rounded-full bg-ink"
    />
  );
}
