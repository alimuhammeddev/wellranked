import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import logo from "./assets/logo.png";
import { contact, footerNav, socials } from "../lib/site";

const WORDMARK = ["W", "e", "l", "l", "R", "a", "n", "k", "e", "d"];

const socialIcons: Record<string, typeof FaInstagram> = {
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
};

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink/10 bg-white">
      <div className="overflow-hidden">
        <div className="container-x pt-16 md:pt-24">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Brand + contact */}
            <div className="lg:col-span-5">
              <Link href="/" aria-label="WellRanked home" className="inline-block">
                <Image src={logo} alt="WellRanked" sizes="200px" className="h-auto w-44 md:w-48" />
              </Link>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">
                The outsourced marketing department for UK small businesses.
              </p>

              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Email
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-display text-lg font-semibold tracking-[-0.02em] text-ink hover:text-brand"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Phone
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={contact.phoneHref}
                      className="font-display text-lg font-semibold tracking-[-0.02em] text-ink hover:text-brand"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Office
                  </dt>
                  <dd className="mt-2 not-italic leading-relaxed text-ink">
                    <address className="not-italic">
                      {contact.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Link columns */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10"
            >
              {footerNav.map((group) => (
                <div key={group.title}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {group.title}
                  </p>
                  <ul className="mt-5 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-[0.98rem] text-ink hover:text-brand"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="col-span-2 rounded-3xl bg-paper p-6 sm:col-span-3 md:flex md:items-center md:justify-between md:gap-6">
                <div>
                  <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    See where you could grow next.
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    A free review of your website, Google visibility and reviews.
                  </p>
                </div>
                <Link
                  href="/growth-audit"
                  className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark md:mt-0"
                >
                  Book free audit
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col gap-6 border-t border-ink/10 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} WellRanked. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-ink">
                Privacy &amp; Cookie Policy
              </Link>
              <div className="flex items-center gap-2">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WellRanked on ${social.label}`}
                      className="flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink hover:border-brand hover:bg-brand hover:text-white"
                    >
                      <Icon size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden">
          <p className="flex justify-center font-display text-[17.6vw] font-bold leading-[0.8] tracking-[-0.065em]">
            {WORDMARK.map((letter, i) => (
              <span
                key={i}
                className={`inline-block translate-y-[18%] ${i < 4 ? "text-ink" : "text-brand"}`}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
