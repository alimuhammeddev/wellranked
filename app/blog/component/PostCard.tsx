import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type BlogPost } from "../posts";

type PostCardProps = {
  post: BlogPost;
  variant?: "default" | "feature";
  headingLevel?: "h2" | "h3";
  /** Preload the image (only for the first, above-the-fold card). */
  eager?: boolean;
};

export function PostMeta({ post, tone = "dark" }: { post: BlogPost; tone?: "dark" | "light" }) {
  const muted = tone === "light" ? "text-white/60" : "text-muted";
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${muted}`}>
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

export default function PostCard({
  post,
  variant = "default",
  headingLevel: Heading = "h3",
  eager = false,
}: PostCardProps) {
  const href = `/blog/${post.slug}`;

  if (variant === "feature") {
    return (
      <article data-cursor="Read" className="group relative grid overflow-hidden rounded-[2rem] bg-white lg:grid-cols-12">
        <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            preload={eager}
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
          />
          <span className="absolute left-5 top-5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            Featured
          </span>
        </div>
        <div className="flex flex-col p-7 md:p-10 lg:col-span-5 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {post.category}
          </p>
          <Heading className="mt-5 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold leading-[1.08] text-ink">
            <Link href={href} className="after:absolute after:inset-0">
              {post.title}
            </Link>
          </Heading>
          <p className="mt-5 line-clamp-4 leading-relaxed text-muted">{post.excerpt}</p>
          <div className="mt-auto flex items-center justify-between gap-4 border-t border-ink/10 pt-6 lg:mt-10">
            <PostMeta post={post} />
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-brand"
            >
              <ArrowUpRight
                size={18}
                className="transition-transform duration-500 ease-out-expo group-hover:rotate-45"
              />
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article data-cursor="Read" className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[1.5rem] bg-paper-2 [clip-path:inset(0_round_1.5rem)] transition-[clip-path] duration-700 ease-out-expo group-hover:[clip-path:inset(4%_round_1.25rem)]">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          preload={eager}
          sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.12]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-6">
        <PostMeta post={post} />
        <Heading className="mt-3 text-[1.45rem] font-semibold leading-[1.15] text-ink transition-colors duration-300 group-hover:text-brand md:text-[1.6rem]">
          <Link href={href} className="after:absolute after:inset-0">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 ease-out-expo group-hover:bg-size-[100%_2px]">
              {post.title}
            </span>
          </Link>
        </Heading>
        <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
          Read article
          <span aria-hidden="true" className="relative flex size-4 overflow-hidden">
            <ArrowUpRight size={16} className="transition-transform duration-500 ease-out-expo group-hover:translate-x-full group-hover:-translate-y-full" />
            <ArrowUpRight size={16} className="absolute -translate-x-full translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
          </span>
        </span>
      </div>
    </article>
  );
}
