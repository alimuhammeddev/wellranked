import RevealText from "../../components/ui/RevealText";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import mark from "../../components/assets/icon.svg";
import Reveal from "../../components/Reveal";
import FinalCTA from "../../components/CTA";
import { ButtonLink } from "../../components/ui/Button";
import PostCard, { PostMeta } from "./PostCard";
import ShareLinks from "./ShareLinks";
import TableOfContents from "./TableOfContents";
import { posts, type BlogPost } from "../posts";
import { SITE_URL } from "../../seo";

type ArticleLayoutProps = {
  post: BlogPost;
  /** Opening paragraph(s), shown large under the title. */
  lede: ReactNode;
  children: ReactNode;
};

export default function ArticleLayout({ post, lede, children }: ArticleLayoutProps) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Reading progress */}
      <div
        aria-hidden="true"
        className="reading-progress fixed inset-x-0 top-0 z-[60] h-0.5 rank-line"
      />

      <article>
        <header className="bg-paper pt-32 md:pt-40">
          <div className="container-x">
            <div className="rise flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
                All insights
              </Link>
              <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {post.category}
              </span>
            </div>

            <div className="mx-auto max-w-4xl pb-12 pt-12 text-center md:pb-16 md:pt-16">
              <h1 className="split-reveal text-[clamp(2.1rem,1.3rem+3.4vw,4.4rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink [animation-delay:80ms]">
                <RevealText>{post.title}</RevealText>
              </h1>
              <div className="rise mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 [animation-delay:160ms]">
                <span className="flex items-center gap-2.5 text-sm font-medium text-ink">
                  <span className="flex size-8 items-center justify-center rounded-full bg-white p-1.5">
                    <Image src={mark} alt="" className="size-full" />
                  </span>
                  By WellRanked
                </span>
                <span aria-hidden="true" className="text-ink/20">
                  /
                </span>
                <PostMeta post={post} />
              </div>
            </div>
          </div>

          <div className="container-x">
            <div className="rise relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-paper-2 [animation-delay:220ms] md:aspect-[21/9]">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                preload
                sizes="(min-width: 1320px) 1240px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        <div className="bg-paper pb-24 pt-14 md:pb-32 md:pt-20">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-8 no-scrollbar">
                <TableOfContents containerId="article-body" />
              </div>
            </aside>

            {/* Body */}
            <div className="min-w-0 lg:col-span-8 lg:col-start-5">
              <div className="text-xl leading-relaxed text-ink md:text-[1.35rem] md:leading-[1.6] [&_p+p]:mt-5 [&_strong]:font-semibold">
                {lede}
              </div>

              <div className="my-12 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-5">
                <PostMeta post={post} />
                <ShareLinks url={url} title={post.title} />
              </div>

              <div id="article-body" className="prose-wr">
                {children}
              </div>

              {/* Author */}
              <div className="card-reveal mt-16 flex flex-col gap-6 rounded-[1.75rem] bg-white p-7 sm:flex-row sm:items-center md:p-8">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-paper p-3">
                  <Image src={mark} alt="" className="size-full" />
                </span>
                <div className="flex-1">
                  <p className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                    Written by WellRanked
                  </p>
                  <p className="mt-1 leading-relaxed text-muted">
                    The outsourced marketing department for UK small businesses.
                  </p>
                </div>
                <ButtonLink href="/about" variant="outline" className="shrink-0">
                  About us
                </ButtonLink>
              </div>

              <div className="mt-8 flex justify-end">
                <ShareLinks url={url} title={post.title} />
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-white section-y" aria-labelledby="related-heading">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="related-heading" className="split-reveal text-display-sm font-semibold text-ink">
                <RevealText>Keep reading</RevealText>
              </h2>
              <Link href="/blog" className="text-sm font-semibold text-brand hover:underline">
                View all insights
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {related.map((item) => (
                <Reveal key={item.slug}>
                  <PostCard post={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinalCTA />
    </>
  );
}
