import Reveal from "../Reveal";
import SectionHeading from "../ui/SectionHeading";
import Accent from "../ui/Accent";
import { TextLink } from "../ui/Button";
import PostCard from "../../blog/component/PostCard";
import { posts } from "../../blog/posts";

export default function Insights() {
  const latest = posts.slice(0, 3);

  return (
    <section className="bg-white section-y">
      <div className="container-x">
        <SectionHeading
          index="08"
          eyebrow="Featured insights"
          title={
            <>
              Practical ideas to help your business{" "}
              <Accent>get found and grow.</Accent>
            </>
          }
          intro="Straightforward guidance for UK small businesses. No jargon, just useful next steps."
          action={<TextLink href="/blog">Read all insights</TextLink>}
        />

        <div className="mt-16 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-2">
          {latest.map((post, index) => (
            <Reveal card key={post.slug} delay={index * 0.06}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
