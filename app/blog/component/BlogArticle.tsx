import Image from "next/image";
import Link from "next/link";

const tableClass =
  "w-full min-w-[640px] border-collapse text-left text-sm text-gray-700";
const cellClass = "border-b border-gray-200 px-4 py-3 align-top";

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-gray-200">
      <table className={tableClass}>
        <thead className="bg-blue-50 text-[#102A56]">
          <tr>
            {headers.map((header) => (
              <th className={`${cellClass} font-bold`} key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr className="odd:bg-white even:bg-gray-50" key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td className={cellClass} key={cellIndex}>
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

function ArticleBody() {
  return (
    <div className="mt-10 space-y-10 border-t border-gray-100 pt-8 text-[15px] leading-8 text-gray-700 md:text-lg">
      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Why website cost matters to UK small businesses
        </h2>
        <p className="mt-4">
          A website is rarely the whole marketing plan, but it is where almost
          every channel ends up. People find a UK business through Google
          Search, Maps, referrals, social posts and increasingly AI-generated
          answers, then visit the site to decide whether to get in touch. A site
          that is cheap to build but slow, hard to index or unclear about what
          you sell can waste the budget spent on every other channel.
        </p>
        <p className="mt-4">
          Three market conditions make the cost question more important in 2026.
        </p>
        <p className="mt-4">
          <strong>Search is changing, but the foundations have not.</strong>{" "}
          Google&apos;s guidance on AI features and your website says SEO best
          practices for ordinary Search also apply to AI Overviews and AI Mode;
          there are no additional requirements or special optimisations. To
          appear as a supporting link, a page must be indexed and eligible to
          show with a snippet. A properly built, crawlable site with genuinely
          useful text content is the entry ticket, whether a visitor comes from
          a classic result or an AI answer. Google&apos;s guide to generative AI
          search also points business owners towards keeping local business and
          ecommerce details accurate.
        </p>
        <p className="mt-4">
          <strong>Qualified traffic matters more than volume.</strong> A
          modestly priced site that ranks for the services you actually sell and
          turns visitors into enquiries is a better investment than an expensive
          one that attracts the wrong audience. The build price on its own tells
          you little; what matters is what the money buys: page structure,
          content, speed, tracking and the ability to improve the site over
          time.
        </p>
        <p className="mt-4">
          <strong>Running a website carries ongoing risk and cost.</strong> The
          UK Government&apos;s Cyber Security Breaches Survey 2025/2026,
          published on 30 April 2026, found that 43% of UK businesses identified
          a breach or attack in the previous 12 months, including 46% of small
          and 42% of micro businesses. It also reported that small businesses
          slipped back towards 2023/24 levels on several basic practices, such
          as cyber security risk assessments (41%, down from 48%). A website
          that is never updated or monitored is a liability, which is why
          maintenance belongs in the budget from day one.
        </p>
        <p className="mt-4">
          For small and medium-sized businesses, quotes are hard to compare. One
          supplier includes copywriting, tracking and a year of hosting; another
          prices only the design. The sections below explain realistic ranges,
          what drives them and how to compare like with like.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Small business website cost in the UK: the four main routes
        </h2>
        <p className="mt-4">
          Most UK small businesses choose between four ways of getting a
          website. These ranges come from 2026 UK pricing guides and differ
          between sources, so read them as bands rather than fixed prices.
        </p>
        <ol className="mt-4 list-decimal space-y-4 pl-6">
          <li>
            <strong>DIY website builder.</strong> Platforms such as Wix and
            Squarespace are the cheapest way to get online. Flow Converts puts
            DIY builders at £100–£400 a year, while Melt Design quotes roughly
            the same including a domain and business email. Startups.co.uk
            reports builder plans ranging from £1.99 to £259 a month depending
            on features and ecommerce capability. The real cost is your time,
            and you are renting a platform rather than owning a site.
          </li>
          <li>
            <strong>Freelance web designer or developer.</strong> Guides
            typically place freelancer builds between £500 and £3,000 for a
            small business site, with Pixelish citing up to £5,000 for larger
            scopes. Amplify Websites reports UK freelancer day rates of
            £400–£700 and small studio day rates of £700–£1,200. Melt Design
            suggests most freelancer builds take two to six weeks. Freelancers
            suit clear, well-defined briefs, though support and capacity can be
            thinner than at a team.
          </li>
          <li>
            <strong>Small studio or regional agency.</strong> Flow Converts
            places small studios at £2,000–£7,500, and Red Eagle puts a
            professional small business site from a regional agency at
            £2,000–£6,000. Agencies are commonly priced at £7,500 and upwards;
            Red Eagle notes that London and complex builds can go well beyond
            £10,000. This tier usually adds a defined process, project
            management, testing and multiple specialists.
          </li>
          <li>
            <strong>Pay-monthly website plans.</strong> This model rolls design,
            hosting and upkeep into one monthly fee. First Ideas reports UK
            plans from about £25 to £249 a month, while Mensia cites £90–£300 a
            month. Check who owns the site, design and content if you stop
            paying.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Small business website cost UK by type of site
        </h2>
        <p className="mt-4">
          The type of site matters as much as who builds it. These are market
          estimates from the named sources, not a quote.
        </p>
        <DataTable
          headers={[
            "Type of site",
            "Typical UK cost (market estimate)",
            "Source",
          ]}
          rows={[
            ["One-page or landing page", "£300–£1,000", "Mensia"],
            [
              "Brochure site, 5–10 pages, freelancer",
              "£1,000–£3,000",
              "Pixelish",
            ],
            ["Brochure site, 5–10 pages, agency", "£2,500–£6,000", "Pixelish"],
            ["Professional custom website", "£2,500–£8,000+", "Brambla"],
            [
              "Ecommerce website",
              "£2,000–£20,000+ (Brambla); £5,000–£15,000 (Websp)",
              "Brambla, Websp",
            ],
          ]}
        />
        <p>
          The spread is wide because sources define “small business website”
          differently. Websp, for example, places a custom six-page freelancer
          build at £800–£2,500, well below most other guides. Treat very low
          quotes with care and check what is excluded.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          What a WordPress website costs in the UK
        </h2>
        <p className="mt-4">
          WordPress.org software is free to download, but a WordPress website is
          not free. As Opace explains, the licence can cost £0 while planning,
          design, build and launch still run to thousands of pounds, because
          most of the cost is people&apos;s time. Opace also notes that no
          reliable national dataset defines an “average” WordPress site, so be
          wary of guides giving a single headline figure.
        </p>
        <p className="mt-4">
          Startups.co.uk reports hosting for a WordPress.org site at £5–£60 a
          month, while ProfileTree cites shared hosting from £3–£10 a month for
          modest traffic. The difference is largely what you get: managed
          hosting, backups, security monitoring and support cost more than basic
          shared plans. Brainiac Media estimates that agency WordPress builds
          typically cost around 2.0–2.5 times the equivalent freelancer build.
        </p>
        <p className="mt-4">
          The key distinction is WordPress.org (self-hosted, you own and control
          it) versus WordPress.com (hosted, with more limited customisation).
          For most UK small businesses wanting control over technical SEO,
          performance and future development, self-hosted WordPress is the more
          common choice, but it brings a duty to keep plugins, themes and core
          software updated.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Website monthly costs: what you pay after launch
        </h2>
        <p className="mt-4">
          The build is a one-off cost. Keeping the site live, secure and current
          is not. Published running-cost figures vary considerably, mainly
          because some guides include maintenance and ad hoc edits while others
          cover only hosting and domain.
        </p>
        <DataTable
          headers={[
            "Running cost",
            "Typical UK range (market estimate)",
            "Source",
          ]}
          rows={[
            [
              "Domain name (.co.uk or .com)",
              "£8–£30 a year",
              "First Ideas, 123 Reg",
            ],
            ["Hosting", "£5–£50 a month", "First Ideas"],
            [
              "Business email on your domain",
              "£0–£6 a month per inbox",
              "First Ideas",
            ],
            [
              "Maintenance and updates",
              "£30–£300 a month, depending on inclusions",
              "Pixelish",
            ],
            [
              "Designer or developer edits (ad hoc)",
              "£80–£150 an hour",
              "Amplify Websites",
            ],
            [
              "Total running cost, excluding new work",
              "£150–£600 a year (Flow Converts); £500–£2,000 a year (Pixelish)",
              "Flow Converts, Pixelish",
            ],
          ]}
        />
        <p>
          The gap between £150 and £2,000 a year is not an error. It reflects
          whether the figure includes managed hosting, security patching,
          backups, content changes and support. When comparing quotes, ask
          exactly which of those a monthly fee covers.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          What drives small business website cost in the UK
        </h2>
        <p className="mt-4">
          Five factors explain most of the difference between a £1,500 and a
          £15,000 quote.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6">
          <li>
            <strong>Who builds it.</strong> Day rates are the foundation of most
            agency and freelancer quotes. Amplify&apos;s UK figures of £400–£700
            for freelancers and £700–£1,200 for small studios mean a ten-day
            build and a thirty-day build are priced very differently.
          </li>
          <li>
            <strong>Design and templates.</strong> Page count matters less than
            the number of unique layouts. A twenty-page site built on four
            templates costs less than a five-page site where each page is
            designed from scratch.
          </li>
          <li>
            <strong>Content.</strong> Copywriting, photography and video are
            frequently excluded. If you need them produced, they can be a large
            share of the real project cost.
          </li>
          <li>
            <strong>Functionality.</strong> Booking systems, payments, CRM
            integrations, member areas and large product catalogues add
            development and testing time.
          </li>
          <li>
            <strong>Technical standard.</strong> Performance tuning,
            accessibility, structured data and an SEO-ready architecture take
            deliberate work. They are rarely visible on launch day but are
            expensive to retrofit.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Costs that rarely appear on the quote
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-6">
          <li>
            <strong>VAT.</strong> Some guides state ranges excluding VAT. If
            your business is VAT-registered you can usually reclaim it, but
            check with your accountant.
          </li>
          <li>
            <strong>Cookie and privacy compliance.</strong> UK websites that set
            non-essential cookies or similar technologies need a compliant
            consent mechanism under PECR. The ICO&apos;s storage and access
            technologies guidance (reported as finalised on 29 April 2026)
            extends this beyond cookies to pixels, local storage and
            fingerprinting. Check the primary text on the ICO website and make
            sure the build includes consent management that blocks tracking
            until consent is given.
          </li>
          <li>
            <strong>Accessibility.</strong> The Equality Act 2010 requires
            service providers to consider reasonable adjustments for disabled
            people; secondary summaries such as Acquia&apos;s UK guide note no
            exemption based on organisation size. Public sector sites must meet
            WCAG 2.2 AA under the 2018 Regulations, making it a sensible
            benchmark for private sites too. UK businesses serving EU customers
            may also fall under the European Accessibility Act. Confirm your
            position with GOV.UK guidance or a solicitor.
          </li>
          <li>
            <strong>Analytics and search set-up.</strong> Google Analytics 4,
            Google Search Console, XML sitemaps and redirect mapping for
            redesigns are often assumed rather than priced.
          </li>
          <li>
            <strong>Migration.</strong> Moving from an old site without a
            redirect plan can lose existing search visibility.
          </li>
          <li>
            <strong>Ongoing improvement.</strong> A website that is built once
            and never developed rarely performs for long.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Build quality and organic search: what a cheap site can cost you later
        </h2>
        <p className="mt-4">
          Build quality shapes organic visibility. Google&apos;s Core Web Vitals
          define “good” performance as Largest Contentful Paint within 2.5
          seconds, Interaction to Next Paint within 200 milliseconds and
          Cumulative Layout Shift of 0.1 or less, assessed at the 75th
          percentile of real visits. Google says page experience is one of many
          signals and its ranking weight is small, so do not expect a speed
          score to rescue weak content. The stronger case for performance is
          commercial: slow, unstable pages lose visitors before they enquire.
        </p>
        <p className="mt-4">
          Google&apos;s AI guidance says pages must be indexed and important
          content should be available as text. A site built mostly from images,
          sliders or JavaScript-rendered content can fail that test. These
          issues are cheap to prevent during the build and costly to fix
          afterwards, which is why a technical SEO review of a quote or
          prototype is worth doing before you sign.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Important factors when budgeting for a small business website
        </h2>
        <p className="mt-4">
          Use these factors to judge whether a quote is fair for what you
          actually need.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6">
          <li>
            <strong>Performance and effectiveness.</strong> Ask what Core Web
            Vitals targets the supplier will build to, and how they will test
            them on real devices. A restaurant site with a heavy video header
            may look impressive but fail on mobile data.
          </li>
          <li>
            <strong>Technical reliability.</strong> Find out where the site is
            hosted, how backups work and who responds if it goes down. A
            £5-a-month host and a managed environment are not equivalent.
          </li>
          <li>
            <strong>Scalability.</strong> Will the platform cope if you add a
            shop, booking system or location pages next year? Rebuilding because
            a template cannot grow is a common hidden cost.
          </li>
          <li>
            <strong>Cost and return on investment.</strong> Compare the
            three-year cost, not only the build price. Flow Converts&apos;
            illustrative example for a small studio build of £4,500 plus £1,800
            of running costs and about £500 of your own time comes to roughly
            £6,800 over three years.
          </li>
          <li>
            <strong>User experience.</strong> Clear navigation, a visible phone
            number or enquiry form, and mobile-first layouts influence whether
            visitors get in touch. Ask to see how the supplier will structure
            key service pages.
          </li>
          <li>
            <strong>Implementation requirements.</strong> Timelines depend on
            you as much as the supplier. Late content is a leading cause of
            delay, so agree who writes, who approves and by when.
          </li>
          <li>
            <strong>Measurement and reporting.</strong> Confirm Google Analytics
            4 and Google Search Console are set up and that you will own the
            accounts. Define what counts as a conversion, such as a form
            submission or call click.
          </li>
          <li>
            <strong>Security and compliance.</strong> Ask about HTTPS, update
            policy, user permissions, cookie consent and accessibility testing.
            The government survey figures above show why small businesses should
            not treat security as optional.
          </li>
          <li>
            <strong>Long-term sustainability.</strong> Make sure you own the
            domain, content and admin access, and that the site can be exported
            or migrated if you change supplier.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Small business website cost UK: comparison of build routes
        </h2>
        <p className="mt-4">
          This table summarises how the main routes compare. Price bands are
          market estimates drawn from the sources cited above and vary by
          provider, scope and location.
        </p>
        <DataTable
          headers={[
            "Comparison factor",
            "DIY builder",
            "Freelancer",
            "Small studio or regional agency",
            "Larger agency or fully custom build",
            "Pay-monthly plan",
          ]}
          rows={[
            [
              "Typical UK cost",
              "£100–£400 a year",
              "£500–£3,000 (up to £5,000 for larger scopes)",
              "£2,000–£7,500",
              "£7,500+ (often £10,000+ in London or for complex builds)",
              "£25–£300 a month, depending on provider",
            ],
            [
              "Primary purpose",
              "Getting online quickly and cheaply",
              "A tailored site on a lean budget",
              "A structured build with a team and a defined process",
              "Complex requirements, integrations or brand-led projects",
              "Spreading cost, with hosting and upkeep bundled",
            ],
            [
              "Key benefits",
              "Low cost, fast, no developer needed",
              "Personal service, flexible, often good value",
              "Project management, testing, broader skills",
              "Specialist depth, scale and support",
              "Predictable bills, support included",
            ],
            [
              "Limitations",
              "Template limits, platform lock-in, your time",
              "Capacity and continuity depend on one person",
              "Higher cost, may need a minimum scope",
              "Highest cost, longer timelines",
              "Ownership and exit terms vary; long-term cost can exceed a one-off build",
            ],
            [
              "Typical timescale",
              "Depends on your time and content",
              "2–6 weeks (Melt Design)",
              "Varies with scope",
              "Varies with scope",
              "Varies",
            ],
            [
              "Ownership and portability",
              "Usually tied to the platform",
              "Usually yours, if agreed in writing",
              "Usually yours, if agreed in writing",
              "Usually yours, if agreed in writing",
              "Check carefully",
            ],
            [
              "SEO and technical control",
              "Limited by platform settings",
              "Depends on the developer's SEO knowledge",
              "Often strong if SEO is in scope",
              "Strong if specified in the brief",
              "Varies by provider",
            ],
            [
              "Best suited for",
              "Start-ups testing an idea, very simple sites",
              "Sole traders and small firms with a clear brief",
              "Growing SMEs where the website drives leads",
              "Ecommerce, multi-location and regulated sectors",
              "Owners who prefer an operating cost to a capital outlay",
            ],
            [
              "Implementation complexity",
              "Low",
              "Low to medium",
              "Medium",
              "High",
              "Low",
            ],
          ]}
        />
        <p>
          No route is automatically best. The right choice depends on how much
          the website contributes to revenue, how quickly you need it, and how
          much control you want over technical SEO and future development.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Expert insights: how to judge a website quote like a technical SEO
        </h2>
        <p className="mt-4">
          This section reflects general professional practice in technical SEO
          and digital marketing. It does not draw on specific client results.
        </p>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          What experts check first
        </h3>
        <ul className="mt-3 list-disc space-y-3 pl-6">
          <li>
            <strong>The brief behind the quote.</strong> Which services,
            locations and audiences must the site rank and convert for? A quote
            that does not mention search intent, page structure or conversion
            goals is a design quote, not a growth plan.
          </li>
          <li>
            <strong>Indexability.</strong> Can Google crawl and render the key
            pages? A technical review typically checks robots.txt, canonical
            tags, XML sitemaps and whether important content exists as text
            rather than inside images or scripts, in line with Google&apos;s AI
            features guidance.
          </li>
          <li>
            <strong>Information architecture.</strong> Is there a distinct page
            for each commercially important service or location, or is
            everything squeezed onto one page?
          </li>
          <li>
            <strong>Measurement.</strong> Are Google Analytics 4 key events and
            Google Search Console in place from day one, and owned by you?
          </li>
          <li>
            <strong>Current performance.</strong> For a redesign, what do
            real-user Core Web Vitals and existing organic landing pages look
            like today? That baseline decides what must be protected.
          </li>
        </ul>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Common mistakes experts see
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            Treating design polish as the main value and content as an
            afterthought.
          </li>
          <li>
            Believing a new website will generate enquiries without any search,
            local or referral strategy behind it.
          </li>
          <li>Choosing the lowest quote without comparing what is excluded.</li>
          <li>
            Assuming a plugin or theme setting makes a site “SEO-friendly” on
            its own.
          </li>
        </ul>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Hidden factors that matter
        </h3>
        <ul className="mt-3 list-disc space-y-3 pl-6">
          <li>
            <strong>Redirects and URL changes.</strong> A redesign that changes
            URLs without a redirect map can erase years of accumulated
            visibility.
          </li>
          <li>
            <strong>Third-party scripts.</strong> Chat widgets, trackers and
            page builders add weight and can slow interaction, affecting the INP
            metric.
          </li>
          <li>
            <strong>Consent configuration.</strong> Analytics that fire before
            consent is given create a compliance problem and may distort data
            once consent is correctly enforced.
          </li>
          <li>
            <strong>Content ownership.</strong> If copy and images were licensed
            rather than assigned, you may not be able to reuse them elsewhere.
          </li>
          <li>
            <strong>Platform ceilings.</strong> Some builders limit control over
            page templates, structured data or server-level settings.
          </li>
        </ul>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Long-term success factors
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            A maintenance routine for updates, backups and uptime monitoring.
          </li>
          <li>
            A content plan that answers real customer questions, because Google
            says unique, helpful content is the factor most likely to influence
            visibility in generative AI search over time.
          </li>
          <li>
            Regular review of Search Console and GA4 data to see which pages
            generate impressions and enquiries.
          </li>
          <li>
            A small, recurring improvement budget rather than a large rebuild
            every few years.
          </li>
        </ul>
        <p className="mt-4">
          The reasoning is simple: a website is an operating asset, not a
          one-off purchase. Suppliers who ask about your customers, competitors
          and lead process before quoting are usually thinking about the outcome
          rather than the artwork.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          How Wellranked can help
        </h2>
        <p className="mt-4">
          Wellranked Marketing helps UK businesses improve online visibility,
          attract relevant audiences, generate qualified leads and achieve
          sustainable digital growth through strategic internet marketing. For a
          business planning or reviewing a website, that matters at three
          points.
        </p>
        <ul className="mt-4 list-disc space-y-3 pl-6">
          <li>
            <strong>Before you commit to a build.</strong> A website designed
            without search in mind often has to be reworked later. An SEO audit
            and technical SEO review of a quote, prototype or existing site can
            show whether the proposed structure, speed and tracking support your
            goals, so you can compare suppliers on substance rather than price
            alone.
          </li>
          <li>
            <strong>When the site is live.</strong> A site only generates
            enquiries if the right people can find it. Wellranked&apos;s SEO
            services—including on-page and off-page work, content marketing,
            local SEO and Google Business Profile optimisation—are designed to
            help businesses appear for relevant searches, including
            location-based queries that drive many UK local enquiries.
          </li>
          <li>
            <strong>As search evolves.</strong> AI-powered search rewards clear,
            well-structured, trustworthy content. Wellranked&apos;s AI search
            optimisation (AEO, GEO and AIO) focuses on making content easier for
            search and answer engines to understand, without promising citations
            or placements, which nobody can guarantee.
          </li>
        </ul>
        <p className="mt-4">
          Wellranked also supports website optimisation and performance,
          conversion optimisation and reporting, so you can see which pages
          bring visitors, which turn visitors into enquiries and where budget
          should go next. If you have a quote in hand or a site that is not
          performing, request an SEO audit or talk to the Wellranked team about
          your growth objectives.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          UK market insights: freelancers, agencies, retainers and ROI
        </h2>
        <p className="mt-4">
          All prices here are market estimates from published UK sources. None
          is a Wellranked price, and nothing here is a guarantee of results.
        </p>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Freelancer, agency or in-house?
        </h3>
        <ul className="mt-3 list-disc space-y-3 pl-6">
          <li>
            <strong>Freelancer.</strong> Best when the brief is clear and the
            scope is contained. Day rates of £400–£700 (Amplify Websites) keep
            costs lower, but you depend on one person&apos;s availability and
            skills. Ask who maintains the site if they become unavailable.
          </li>
          <li>
            <strong>Small studio or agency.</strong> Broader skills, a defined
            process and continuity cost more. Red Eagle&apos;s regional agency
            range of £2,000–£6,000 and Flow Converts&apos; small studio range of
            £2,000–£7,500 overlap, suggesting this is the realistic centre of
            the market for a professionally managed small business site.
          </li>
          <li>
            <strong>In-house.</strong> For most small businesses, a permanent
            developer is hard to justify for a brochure or lead-generation site.
            In-house makes more sense when the website is the product, for
            example a large ecommerce operation with constant changes.
          </li>
        </ul>
        <p className="mt-4">
          London pricing is often higher: Red Eagle notes London and complex
          builds frequently exceed £10,000. Location matters less than scope,
          though. Many UK suppliers work remotely with clients across the
          country, so compare capability and process before geography.
        </p>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          One-off build versus monthly retainer
        </h3>
        <p className="mt-3">
          A website build is typically a one-off project, while visibility work
          is continuous. Keep the two budgets separate.
        </p>
        <ul className="mt-3 list-disc space-y-3 pl-6">
          <li>
            <strong>One-off build.</strong> Pays for design, development,
            content set-up and launch.
          </li>
          <li>
            <strong>Maintenance plan.</strong> Covers updates, security, backups
            and small edits (see the running cost table above).
          </li>
          <li>
            <strong>Monthly marketing retainer.</strong> Covers ongoing SEO,
            content, local search and reporting. Published entry points vary
            widely: some providers state minimums of around £300–£400 a month
            (Outrank&apos;s stated guideline for clients and
            BemunchieOnline&apos;s local SEO starting price), while larger
            agencies price far higher. Ask what the retainer includes and what
            you will receive each month.
          </li>
        </ul>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Budget allocation and expected deliverables
        </h3>
        <p className="mt-3">
          There is no universal split, and any fixed percentage would be
          invented. A practical approach is to budget in three layers: the
          build, running costs and a recurring improvement or marketing line. At
          minimum, a professional quote should specify pages and templates,
          content responsibilities, tracking set-up, performance and
          accessibility targets, number of revision rounds, launch support and
          what happens after launch.
        </p>
        <h3 className="mt-6 text-xl font-bold text-[#102A56]">
          Measuring return on investment
        </h3>
        <p className="mt-3">
          Return depends on how the site is used, so decide in advance what you
          will measure.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            Define a conversion: a form enquiry, phone call, booking or
            purchase.
          </li>
          <li>
            Record the baseline: organic clicks and impressions in Google Search
            Console, and conversions in Google Analytics 4.
          </li>
          <li>
            Review monthly, looking at which pages attract qualified visitors
            and where they drop out.
          </li>
          <li>
            Compare cost per enquiry against the value of an average customer.
          </li>
        </ul>
        <p className="mt-4">
          Flow Converts&apos; three-year example—around £6,800 for a small
          studio build including running costs and your own time—shows how to
          frame this: divide the total by the enquiries and customers the site
          generates, rather than judging the build price in isolation.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Pro tips from Wellranked experts: eight ways to control your website
          budget
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-6">
          <li>
            <strong>Write a one-page brief before asking for quotes.</strong>{" "}
            List your services, target locations, expected pages, who writes the
            content and what an enquiry looks like. Suppliers can then quote on
            the same basis, making prices comparable.
          </li>
          <li>
            <strong>Own your core assets.</strong> Register the domain in your
            own name, keep admin access and make sure your Google Analytics 4
            and Search Console accounts belong to you. This protects you if you
            change supplier.
          </li>
          <li>
            <strong>Prepare content first.</strong> Late text and images delay
            projects and push costs up. Draft service pages around the questions
            customers actually ask.
          </li>
          <li>
            <strong>Plan redirects before redesigning.</strong> List existing
            URLs that attract organic traffic and agree a redirect map, then
            submit the new XML sitemap in Search Console at launch.
          </li>
          <li>
            <strong>Set performance targets in the contract.</strong> Ask for
            Core Web Vitals targets (LCP 2.5 seconds or less, INP 200
            milliseconds or less, CLS 0.1 or less) measured on field data where
            available, and test a competitor&apos;s site in PageSpeed Insights
            to see what is realistic.
          </li>
          <li>
            <strong>Build consent properly.</strong> Make sure analytics and
            marketing tags do not fire before consent where PECR requires it,
            and test this after launch. Review the ICO&apos;s current guidance
            on storage and access technologies.
          </li>
          <li>
            <strong>Target WCAG 2.2 AA.</strong> It is a recognised benchmark,
            reduces legal and reputational risk and usually improves usability
            for everyone. Ask suppliers how they test it.
          </li>
          <li>
            <strong>Budget for year two.</strong> Reserve money for maintenance,
            content updates and improvement. A small regular spend usually
            outperforms a large rebuild after a neglected site stops working.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Common website budgeting mistakes UK businesses should avoid
        </h2>
        <ol className="mt-4 list-decimal space-y-4 pl-6">
          <li>
            <strong>Choosing on price alone.</strong> Comparing a £1,000 quote
            with a £4,000 one as if they are the same product misses exclusions
            such as content, tracking, accessibility and support. Compare quotes
            line by line against your brief.
          </li>
          <li>
            <strong>Forgetting running costs.</strong> Budgeting only for the
            build overlooks published running-cost estimates of around £150 to
            £2,400 a year, depending on inclusions. Add hosting, maintenance,
            security, domain, email and edits to your budget.
          </li>
          <li>
            <strong>Not owning the site.</strong> If a platform or supplier
            holds the domain, hosting or content, moving later can mean starting
            again. Agree ownership and export rights in writing.
          </li>
          <li>
            <strong>Treating SEO as an add-on.</strong> Building first and
            thinking about search afterwards makes page structure, URLs and
            speed expensive to change. Involve SEO at the brief and wireframe
            stage.
          </li>
          <li>
            <strong>Redesigning without a redirect plan.</strong> Changing URLs
            without mapping the old ones sends visitors and search engines to
            error pages and visibility can drop. Map and test redirects before
            launch, then monitor Search Console.
          </li>
          <li>
            <strong>Loading tracking before consent.</strong> Analytics and
            advertising tags that fire as soon as the page loads can breach PECR
            requirements for most non-essential storage and access technologies.
            Configure a consent tool so non-essential tags wait for consent, and
            test it.
          </li>
          <li>
            <strong>
              Expecting a new site to attract customers by itself.
            </strong>{" "}
            A website is a destination, not a traffic source. Plan SEO, Google
            Business Profile, content and referral activity alongside the build.
          </li>
          <li>
            <strong>Ignoring accessibility and mobile use.</strong> Desktop-only
            testing and skipped accessibility checks can exclude customers and
            create risk under the Equality Act. Test on real phones, check
            keyboard navigation and colour contrast, and aim for WCAG 2.2 AA.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Frequently asked questions about small business website cost in the UK
        </h2>
        <div className="mt-4 space-y-5">
          <div>
            <h3 className="font-bold text-[#102A56]">
              How much does a small business website cost in the UK?
            </h3>
            <p className="mt-1">
              Most UK small businesses pay roughly £1,500–£6,000 for a
              professionally built website in 2026, according to published UK
              guides. Some freelancer builds start nearer £500–£1,000, and
              custom or ecommerce projects can exceed £10,000. DIY builders cost
              around £100–£400 a year. Budget for hosting, maintenance and
              updates on top.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              How much does a WordPress website cost in the UK?
            </h3>
            <p className="mt-1">
              WordPress software is free, but a site needs hosting, a domain, a
              theme or custom design, plugins and skilled time. DIY WordPress
              can cost around £36–£432 a year according to Startups.co.uk, while
              professional builds follow the same freelancer, studio and agency
              bands as other custom sites. Maintenance is an ongoing cost.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              What are the monthly costs of running a website?
            </h3>
            <p className="mt-1">
              Typical running costs include hosting (about £5–£50 a month), a
              domain (£8–£30 a year), optional business email and maintenance
              (£30–£300 a month, depending on inclusions). Published totals
              range from about £150 to £2,400 a year, depending on whether
              updates, security and edits are included.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              How long does a small business website take to build?
            </h3>
            <p className="mt-1">
              Melt Design suggests freelancer builds usually take two to six
              weeks. Timelines vary with scope, templates and integrations, but
              delays most often come from late content and slow approvals. Agree
              responsibilities and deadlines in writing, and prepare copy and
              images before design starts.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              Which website option is best for a small business?
            </h3>
            <p className="mt-1">
              It depends on how much the website contributes to revenue. DIY
              builders suit simple, low-risk sites, freelancers suit clear
              briefs on lean budgets, and studios or agencies suit sites that
              must generate leads or support growth. Whichever you choose, make
              sure you own the domain, content and analytics accounts.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              What should businesses avoid when budgeting for a website?
            </h3>
            <p className="mt-1">
              Avoid choosing on price alone, building without a content plan,
              launching without redirects, loading tracking before consent and
              ignoring maintenance. Also avoid arrangements where a supplier
              controls your domain or hosting without a clear exit route,
              because changing supplier later can become expensive.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              How can I measure whether my website is worth the cost?
            </h3>
            <p className="mt-1">
              Define a conversion such as an enquiry, call or sale, then track
              it in Google Analytics 4 alongside organic clicks and impressions
              in Google Search Console. Compare the total cost over three years
              with the enquiries and customers generated. Review monthly to see
              which pages perform and which do not.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              Should I hire an agency or build the website myself?
            </h3>
            <p className="mt-1">
              Build it yourself if the site is simple and you have time to learn
              the platform. Hire a freelancer or agency when the website must
              generate leads, rank in search, integrate with other systems or
              meet accessibility and consent requirements. Count the cost of
              your own time and any later rework.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              Does a website quote include SEO?
            </h3>
            <p className="mt-1">
              Not necessarily. Many quotes cover design and build only. Check
              whether they include page structure, metadata, redirects,
              analytics, Search Console set-up and performance targets. Ongoing
              SEO, such as content, local search and link building, is usually a
              separate monthly service, so ask exactly what is included.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-[#102A56]">
              How can Wellranked help with my website?
            </h3>
            <p className="mt-1">
              Wellranked Marketing helps UK businesses improve online visibility
              and generate qualified leads through strategic digital marketing.
              That can include reviewing a website quote or existing site for
              technical SEO issues, improving local and organic search
              performance, and setting up measurement so you can see which pages
              produce enquiries.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#102A56]">
          Conclusion: budgeting for a small business website in the UK
        </h2>
        <p className="mt-4">
          Small business website cost UK figures in 2026 span a wide range, from
          a few hundred pounds a year for a DIY builder to £10,000 or more for
          custom or ecommerce projects. For most businesses that need a
          professional, lead-generating site, the realistic middle is roughly
          £1,500–£6,000 for the build plus a separate allowance for hosting,
          maintenance and improvement. The most useful comparison is not the
          cheapest quote but the three-year cost of a site you own, that search
          engines can crawl, and that you can measure.
        </p>
        <p className="mt-4">
          Your practical next step is to write a short brief, request
          like-for-like quotes and ask each supplier how the site will be
          structured for search, measured and maintained. If you want an
          independent view of a quote or an existing site, Wellranked Marketing
          can help you check technical SEO foundations, local search readiness
          and tracking before you commit.
        </p>
        <div className="mt-6 rounded-2xl bg-blue-50 p-6">
          <h3 className="text-xl font-bold text-[#102A56]">
            Ready to improve your online visibility and grow your business?
          </h3>
          <p className="mt-2">
            Discover how Wellranked can help your business attract more relevant
            traffic, generate qualified leads and improve its search
            performance.
          </p>
          <Link
            href="/growth-audit"
            className="mt-5 inline-flex items-center rounded-xl bg-[#145EEE] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#102A56]"
          >
            Book your free Growth Audit
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function BlogArticle() {
  return (
    <div className="relative mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link
        href="/blog"
        className="mt-28 inline-flex items-center gap-2 text-sm font-semibold text-[#145EEE] transition-colors hover:text-[#102A56]"
      >
        <span aria-hidden="true">←</span>
        Back to all articles
      </Link>

      <article className="mt-7 rounded-3xl border border-[#102A56]/10 bg-white p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">
          <time dateTime="2026-11-10">Nov 10, 2026</time>
          <span aria-hidden="true">·</span>
          <span>By WellRanked</span>
          <span aria-hidden="true">·</span>
          <span>Small business websites</span>
        </div>
        <Image
          src="/images/small-business-website-cost-uk-photo.jpg"
          alt="Laptop displaying a website analytics dashboard"
          width={1600}
          height={1140}
          preload
          className="mt-7 h-auto w-full rounded-2xl object-cover"
        />
        <h1 className="mt-5 text-3xl font-bold leading-snug text-[#102A56] md:text-4xl">
          Small Business Website Cost UK: How Much Should You Pay in 2026?
        </h1>
        <p className="mt-5 text-base leading-8 text-gray-700">
          Small business website cost UK in 2026 typically runs from roughly
          £100–£400 a year for a DIY builder to £1,500–£6,000 for a
          professionally built site, rising beyond £10,000 for custom or
          ecommerce projects. Published UK guides disagree, so treat these as
          market estimates, and budget separately for hosting, maintenance and
          updates.
        </p>
        <p className="mt-4 text-sm leading-7 text-gray-500">
          Figures in this guide are market estimates compiled from UK pricing
          guides published in 2026, not Wellranked prices. Guides differ on
          whether VAT is included, so always confirm this on any quote.
        </p>

        <ArticleBody />
      </article>
    </div>
  );
}
