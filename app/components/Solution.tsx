"use client";

import { BadgeCheck, Pin } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const ACCENTS = ["#145EEE", "#145EEE", "#145EEE", "#145EEE"];

const solutions = [
  {
    title: "Website Build & Management",
    image: "/images/websitebuild.PNG",
    description:
      "A custom, mobile-friendly website built to showcase your services, attract visitors, and turn them into enquiries. We keep it secure and up to date.",
  },
  {
    title: "AI Customer Response Assistant",
    image: "/images/airesponse.PNG",
    description:
      "Give customers quick, helpful answers around the clock. The AI assistant handles common questions and routine requests so no enquiry gets overlooked.",
  },
  {
    title: "Local SEO & Google Visibility",
    image: "/images/seo.PNG",
    description:
      "Help nearby customers find you with local keyword targeting, stronger search visibility, and ongoing tracking of your rankings and results.",
  },
  {
    title: "Google Business Profile Management",
    image: "/images/googlebusiness.PNG",
    description:
      "Keep your Google profile accurate and engaging with updated business details, fresh photos and posts, and insights into how customers find you.",
  },
  {
    title: "Review Management & Reputation Management",
    image: "/images/googlereview.PNG",
    description:
      "Encourage happy customers to leave reviews, respond to feedback, and build the strong online reputation that helps new customers choose you.",
  },
  {
    title: "Unlimited Business Graphics",
    image: "/images/graphics.PNG",
    description:
      "Get polished, on-brand graphics for promotions, campaigns, and everyday business needs, ready to use across your digital channels.",
  },
  {
    title: "3 Social Media Graphics Posts per Week",
    image: "/images/social.PNG",
    description:
      "Keep your social channels active with three custom-designed posts each week, created to showcase your business and engage your audience.",
  },
  {
    title: "Email Marketing & Ads Management on Accelerator",
    image: "/images/email.PNG",
    description:
      "Nurture your audience with targeted email campaigns and reach new customers through managed Meta and Google ads, with performance tracked.",
  },
].map((item, i) => ({ ...item, color: ACCENTS[i % ACCENTS.length] }));

export default function SolutionSection() {
  const [activeCard, setActiveCard] = useState(0);
  const [showWatermark, setShowWatermark] = useState(false);

  const scrollDirection = useRef<"up" | "down">("down");
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      scrollDirection.current = currentY > lastScrollY.current ? "down" : "up";
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const lastIndex = solutions.length - 1;
  const active = solutions[activeCard];

  return (
    <section
      className="relative md:py-20 py-16"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage:
          "radial-gradient(rgba(16,42,86,0.06) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="max-w-6xl mx-auto lg:px-0 md:px-5 px-5">
        {/* Header */}
        <Reveal
          delay={0.15}
          className="relative z-20 text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex mx-auto items-center gap-1.5 rounded-full border border-[#145EEE] bg-blue-50 px-4 py-2 text-sm font-semibold text-[#145EEE] tracking-[0.18em]">
            One Team. One Monthly Fee.
          </span>

          <h2 className="mt-6 text-2xl lg:text-4xl md:text-3xl font-bold leading-tight text-[#102A56]">
            Everything, pinned to one board.
          </h2>

          <p className="mt-3 md:text-lg leading-8 text-gray-600">
            Instead of hiring a developer, SEO specialist, designer, social
            manager and ads expert separately,{" "}
            <span className="font-semibold text-[#145EEE]">
              WellRanked runs it all as one connected team
            </span>{" "}
            every piece working off the same plan.
          </p>
        </Reveal>

        {/* Board */}
        <div className="relative mt-16 md:mt-24">
          {/* Fixed watermark */}
          <div
            className={`pointer-events-none fixed inset-0 z-0 flex items-center justify-center px-6 transition-opacity duration-300 ${
              showWatermark ? "opacity-100" : "opacity-0"
            }`}
          >
            <p
              aria-hidden="true"
              style={{ color: active.color, opacity: 0.14 }}
              className="max-w-5xl text-center text-[46px] md:text-[76px] font-black italic leading-[0.9] tracking-tight select-none transition-colors duration-300"
            >
              {active.title}
            </p>
          </div>

          {/* Center thread */}
          <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 border-l-2 border-dashed border-[#102A56]/20 md:block" />

          <div className="space-y-14 md:space-y-20">
            {solutions.map(({ title, image, color, description }, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={title}
                  className={`relative z-10 flex ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                  viewport={{ amount: 0.6, once: false }}
                  onViewportEnter={() => {
                    setActiveCard(index);
                    setShowWatermark(index > 0);
                  }}
                  onViewportLeave={() => {
                    if (index === 0 && scrollDirection.current === "up") {
                      setShowWatermark(false);
                    }
                    if (
                      index === lastIndex &&
                      scrollDirection.current === "down"
                    ) {
                      setShowWatermark(false);
                    }
                  }}
                >
                  {/* Pin on the thread */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-8 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-[#F3ECDD] md:block"
                    style={{ backgroundColor: color }}
                  />

                  <Reveal
                    className="relative w-full md:w-[47%]"
                    delay={index * 0.06}
                  >
                    <motion.div
                      initial={{ rotate: isLeft ? -1.5 : 1.5 }}
                      whileHover={{ rotate: 0, y: -6 }}
                      className="relative rounded-2xl bg-white p-3 shadow-[0_20px_45px_rgba(16,42,86,0.18)]"
                    >
                    {/* Washi tape */}
                    <div
                      className="absolute -top-3 left-8 h-6 w-16 -rotate-6 rounded-sm opacity-70"
                      style={{ backgroundColor: color }}
                    />

                    {/* Photo */}
                    {/* Photo */}
                    <div className="relative w-full overflow-hidden rounded-lg">
                      <Image
                        src={image}
                        alt={title}
                        width={1200}
                        height={800}
                        className="w-full h-auto rounded-lg"
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 47vw"
                        quality={65}
                      />
                    </div>

                    {/* Content */}
                    <div className="px-2 pb-3 pt-5">
                      <h3 className="text-lg md:text-xl font-bold leading-snug text-[#102A56]">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm md:text-base leading-relaxed text-[#5B5646]">
                        {description}
                      </p>

                      <div
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold"
                        style={{
                          color,
                          backgroundColor: `${color}1A`,
                        }}
                      >
                        <BadgeCheck size={16} />
                        Included
                      </div>
                    </div>
                    </motion.div>
                  </Reveal>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
