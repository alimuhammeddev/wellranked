import Link from "next/link";

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-2xl border border-ink/10 bg-white">
      <table className="w-full min-w-[620px] border-collapse text-left">
        <thead>
          <tr className="bg-ink text-white">
            {headers.map((header) => (
              <th className="px-5 py-4 text-sm font-semibold" key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr className="border-t border-ink/8 even:bg-paper/60" key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  className={`px-5 py-4 align-top ${cellIndex === 0 ? "font-medium text-ink" : ""}`}
                  key={cellIndex}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SeoLede() {
  return (
    <p>
          <strong>SEO for small business UK</strong> is the work of making your
          website and Google Business Profile the clearest, most trusted answer
          when local customers search for what you sell. It covers technical
          SEO, on-page SEO, local SEO and authority.
        </p>
  );
}

export default function SeoSmallBusinessArticleBody() {
  return (
    <>
      <section>
        <h2>The short answer</h2>
        <p>
          Good SEO helps search engines and AI assistants find, understand
          and trust your business. It rests on four parts:
        </p>
        <ol>
          <li><strong>Technical SEO</strong> — make the website searchable and fast.</li>
          <li><strong>On-page SEO</strong> — answer customer searches on useful pages.</li>
          <li><strong>Local SEO</strong> — strengthen your profile, reviews and listings.</li>
          <li><strong>Authority</strong> — earn credible mentions and links.</li>
        </ol>
        <p>
          Most UK small businesses see early movement within three to four
          months and steady, compounding gains between months six and twelve.
        </p>
      </section>

      <section>
        <h2>
          Why SEO still matters for UK small businesses in 2026
        </h2>
        <p>
          Google remains the starting point for most local journeys, holding
          over 90% of the UK search market. AI Overviews and AI assistants
          are changing how answers appear, but they still rely on clear,
          consistent and verifiable business information.
        </p>
        <p>
          The searches that lead directly to calls — for example, “emergency
          electrician near me” — are still won through local rankings,
          reviews and strong service pages. AI tools add another discovery
          route, but they favour businesses that are easy to verify.
        </p>
      </section>

      <section>
        <h2>How does SEO work?</h2>
        <p>
          Search engines crawl pages, add useful information to their index
          and rank the most relevant and trustworthy results. AI search also
          extracts direct passages and recommendations from indexed pages and
          other trusted sources.
        </p>
        <DataTable
          headers={["Term", "What it means", "What it rewards"]}
          rows={[
            ["SEO", "Visibility in organic search", "Relevant, helpful, technically sound pages"],
            ["Local SEO", "Visibility in maps and local results", "Profile, reviews, proximity and consistent listings"],
            ["AEO", "Being quoted in direct answers", "Clear questions with immediate answers"],
            ["GEO", "Being recommended by AI tools", "Brand mentions, reviews and cross-web consistency"],
          ]}
        />
      </section>

      <section>
        <h2>Part 1: Technical SEO</h2>
        <ol>
          <li>Verify your site in Google Search Console and Bing Webmaster Tools and submit the XML sitemap.</li>
          <li>Check important pages are indexed and remove accidental noindex tags or unnecessary robots.txt blocks.</li>
          <li>Make mobile pages fast and pass Core Web Vitals, especially Largest Contentful Paint and layout stability.</li>
          <li>Give every main service a dedicated page with a clean URL and keep important pages within three clicks.</li>
          <li>Add relevant LocalBusiness, Organization, Service and FAQPage structured data, then test it.</li>
          <li>Check whether AI search crawlers are being blocked in robots.txt or by a website firewall.</li>
          <li>Use HTTPS, fix broken links and 404s, remove redirect chains and prepare 301 redirects before migrations.</li>
        </ol>
        <p>
          The most expensive technical mistake is redesigning or migrating a
          website without mapping old URLs to their new destinations.
        </p>
      </section>

      <section>
        <h2>Part 2: On-page SEO</h2>
        <p>
          On-page SEO makes each page the clearest answer to a specific
          customer need. Start with real searches from Search Console,
          Google autocomplete, “People also ask” and the questions your team
          hears on calls.
        </p>
        <ul>
          <li>Match one page to one intent and avoid two pages competing for the same search.</li>
          <li>Use descriptive title tags such as “Boiler Repair in Bolton | Same-Day Callouts”.</li>
          <li>Put a direct, useful answer immediately below question-style subheadings.</li>
          <li>Show real photos, named team members, qualifications, accreditations, prices and case studies.</li>
          <li>Include concrete facts and a consistent business description that AI tools can verify.</li>
          <li>Link services to supporting guides and guides back to the related service.</li>
          <li>Keep tap-to-call numbers and enquiry forms visible on mobile.</li>
        </ul>
        <p>
          AI-written drafts are acceptable, but useful expertise, examples
          and judgement must come from the business.
        </p>
      </section>

      <section>
        <h2>
          Part 3: Local SEO for small business
        </h2>
        <p>
          Local SEO improves visibility in the Google map pack and “near me”
          results. Google uses relevance, distance and prominence. Businesses
          can strongly influence relevance and prominence, but not premises
          location.
        </p>
        <h3>Optimise your Google Business Profile</h3>
        <ul>
          <li>Claim and verify the profile and keep ownership with the business.</li>
          <li>Use the real business name and choose the most specific primary category.</li>
          <li>Set the correct service area, add services and prices, and keep opening hours accurate.</li>
          <li>Post real photos and recent updates; track the profile link with UTM parameters.</li>
        </ul>
        <h3>Build a review process</h3>
        <p>
          Ask every happy customer at the right moment, reply to every review
          and never buy or incentivise reviews. Keep a presence on relevant
          sector review platforms alongside Google.
        </p>
        <h3>Keep business details consistent</h3>
        <p>
          Use the same name, address and phone number on your website,
          Google, Bing, Apple Business Connect, social profiles and trade
          directories.
        </p>
      </section>

      <section>
        <h2>Part 4: Authority</h2>
        <p>
          Authority is what the rest of the web says about you. Relevant
          links and mentions from trusted organisations show both Google and
          AI tools that the business is real and respected.
        </p>
        <ul>
          <li>Earn links from suppliers, trade bodies, chambers, local news and community organisations.</li>
          <li>Pursue useful brand mentions in roundups, articles, forums and review platforms.</li>
          <li>Keep the name, description, logo and contact details consistent everywhere.</li>
          <li>Create original references, such as local price surveys or data from real completed work.</li>
          <li>Check your AI visibility monthly and monitor referral visits from AI platforms.</li>
        </ul>
        <p>
          Avoid buying links or joining link schemes. They breach Google’s
          spam policies and are rarely worth the risk.
        </p>
      </section>

      <section>
        <h2>How long does SEO take? A realistic 12-month timeline</h2>
        <DataTable
          headers={["Period", "Primary work", "What to expect"]}
          rows={[
            ["Months 1–3", "Audit, technical fixes, tracking and core pages", "Rankings may wobble while Google recrawls the site"],
            ["Months 4–6", "Reviews, listings and location pages", "Long-tail rankings and calls from the profile improve"],
            ["Months 7–9", "Guides, local links and PR", "More page-one visibility and steadier enquiries"],
            ["Months 10–12", "Refresh, measure and expand", "Authority starts compounding across harder searches"],
          ]}
        />
        <p>
          Speed depends on the starting point, market competition, work
          completed each month and consistency.
        </p>
      </section>

      <section>
        <h2>
          SEO checklist for small business (2026)
        </h2>
        <div className="checklist-grid">
          {[
            ["Technical", "Search Console and Bing verified; sitemap submitted; important pages indexed; HTTPS and Core Web Vitals in good shape."],
            ["On-page", "Dedicated service pages; unique titles and descriptions; direct answers; real experience and mobile calls-to-action."],
            ["Local", "Profile claimed and complete; accurate category and service area; steady reviews and consistent NAP details."],
            ["Authority", "Relevant directory and trade listings; local partnerships; original reference content; monthly AI visibility checks."],
            ["Measurement", "GA4 tracks calls, forms and bookings; monthly reporting focuses on enquiries and revenue, not rankings alone."],
          ].map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>
          Frequently asked questions
        </h2>
        <div className="faq-list">
          {[
            ["Is SEO worth it for a small business in the UK?", "Yes, for most businesses whose customers search before they buy. SEO keeps working after the effort is done, unlike paid ads, which stop the day you stop paying."],
            ["How much does SEO cost for a small business in the UK?", "It depends on competition, starting point and required work. Monthly support commonly ranges from a few hundred pounds to around two thousand pounds."],
            ["How long does SEO take to work?", "Most businesses see early movement in three to four months and meaningful results in six to twelve months."],
            ["What is the difference between SEO and local SEO?", "SEO improves general organic visibility. Local SEO focuses on map pack and town or “near me” searches through the profile, reviews and listings."],
            ["Is Google Business Profile part of SEO?", "Yes. It is the core of local SEO and often generates more calls than the website."],
            ["Can I do SEO myself?", "Yes. Owners can handle profile updates, review requests and helpful content. Technical, migration and competitive work often warrants expert support."],
            ["How do I get mentioned in AI Overviews and ChatGPT?", "Keep details consistent, build genuine reviews, answer customer questions directly and earn mentions on trusted local and industry sites."],
            ["Do I need a blog for SEO?", "Not always. Strong service and location pages matter more. A blog helps when it answers real questions and supports those pages."],
          ].map(([question, answer]) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
      <div className="article-cta">
        <h3>Get your free SEO health check</h3>
        <p>
          We will review your technical health, Google Business Profile,
          listing consistency and AI search visibility, then send a plain-
          English action plan.
        </p>
        <Link href="/growth-audit" data-plain>
          Book your free SEO health check
        </Link>
      </div>
    </section>
    </>
  );
}
