import Link from "next/link";
import type { ReactNode } from "react";
import DataTable from "./DataTable";

const SOURCES = {
  whito: "https://whito.co.uk/research/uk-ppc-statistics/",
  wordstreamConversion: "https://www.wordstream.com/blog/conversion-rate-benchmarks",
  wordstreamGoogle: "https://www.wordstream.com/blog/google-ads-benchmarks-2026",
  searchEngineLand:
    "https://searchengineland.com/meta-is-passing-europes-digital-taxes-directly-to-advertisers-471303",
  adthena:
    "https://www.adthena.com/resources/blog/how-to-get-on-ai-overview-ads-and-what-you-can-control/",
};

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const googleVsMetaFaqs = [
  {
    question: "Is Google Ads or Facebook Ads better for a small business?",
    answer:
      "Google Ads is better when customers actively search for your service, such as emergency trades or legal help. Facebook (Meta) Ads is better for visual, local or impulse purchases and for creating demand. Many small businesses start with one and add the other once it is profitable.",
  },
  {
    question: "Are Facebook Ads cheaper than Google Ads?",
    answer:
      "Usually, yes. In WordStream's 2026 benchmarks, Facebook lead campaigns averaged $27.39 per lead, against $66.69 on Google, and were cheaper in 13 of 14 industries. Google leads often show stronger buying intent, so compare cost per customer, not cost per lead.",
  },
  {
    question: "How much should a UK small business spend on PPC?",
    answer:
      "Enough to collect meaningful data: at least 50 to 100 clicks a month per campaign. For many local service businesses that is roughly £500 to £1,500 a month on Google or £300 to £800 on Meta to start, plus any management fee.",
  },
  {
    question: "Do Meta Ads work for local businesses?",
    answer:
      "Yes. You can target a radius of a few miles around your premises and use local photos, offers and click-to-message ads. Salons, gyms, restaurants and estate agents often get their cheapest enquiries from Meta.",
  },
  {
    question: "How long does it take to see results?",
    answer:
      "Google Search campaigns can produce enquiries within days if the account is set up well. Meta campaigns usually need two to four weeks of testing creative and audiences before results settle.",
  },
  {
    question: "Can I run Google Ads and Meta Ads myself?",
    answer:
      "You can, and many owners start that way. The risks are wasted spend on irrelevant searches, missing conversion tracking and creative that is never tested. A specialist pays for themselves when they lower your cost per customer by more than their fee.",
  },
  {
    question: "Does Meta charge extra for UK ads?",
    answer:
      "Since 1 July 2026 Meta adds a 2% location fee to ads shown in the UK, passing on the Digital Services Tax. Google already applies a similar fee.",
  },
];

export function GoogleVsMetaLede() {
  return (
    <>
      <p>
        <strong>Google Ads vs Facebook Ads for small business:</strong> use
        Google Ads when customers already search for what you sell, because you
        pay to appear at the moment of need. Use Facebook and Instagram (Meta)
        Ads when you must create demand, show something visual, or reach a local
        audience cheaply.
      </p>
      <p>
        Most UK small businesses get the best return by starting with one,
        proving it, then adding the other.
      </p>
    </>
  );
}

export default function GoogleVsMetaAdsArticleBody() {
  return (
    <>
      <section>
        <p>
          If you run a small business, every pound of ad spend has a job to do.
          The question is rarely &ldquo;Is paid advertising for small business
          worth it?&rdquo; It is &ldquo;Which platform gets my money working
          fastest?&rdquo;
        </p>
        <p>
          UK businesses are split on the answer. In LOCALiQ&apos;s 2026 survey
          of more than 500 UK businesses, 33% put most of their paid budget into
          Meta, against 25% into Google Ads (
          <Source href={SOURCES.whito}>Whito summary of LOCALiQ UK, January 2026</Source>
          ). That split tells you there is no default winner. The right choice
          depends on how your customers find businesses like yours.
        </p>
        <p>
          This guide explains how each platform works, what clicks and leads
          cost in 2026, and gives a clear verdict for each common type of UK
          small business. If you would rather have a specialist look at your
          numbers, our{" "}
          <Link href="/services-section#ads">Google Ads and Meta Ads management</Link>{" "}
          team can help.
        </p>
      </section>

      <section>
        <h2>What is the difference between Google Ads and Facebook Ads?</h2>
        <p>
          Google Ads captures existing demand; Meta Ads creates new demand.
          Everything else follows from that one difference.
        </p>

        <h3>Google Ads: you pay to answer a search</h3>
        <p>
          Google Ads is pay-per-click (PPC) advertising. You bid on keywords
          such as &ldquo;emergency plumber Bolton&rdquo; and your ad appears
          when someone types that search. You pay only when they click.
        </p>
        <p>
          The person has already told Google what they want. That is why search
          leads usually carry stronger buying intent. It also explains the
          reach: the UK competition regulator found Google handles more than 90%
          of UK general search queries (
          <Source href={SOURCES.whito}>CMA final decision, October 2025, via Whito</Source>
          ).
        </p>
        <p>
          Google Ads also covers Performance Max, Shopping, YouTube and Display,
          but for most small businesses Search campaigns do the heavy lifting.
        </p>

        <h3>Meta Ads: you pay to interrupt a scroll</h3>
        <p>
          Meta Ads run across Facebook, Instagram, Messenger and Threads. Nobody
          is searching for you. Instead, you choose who sees your ad by
          location, age, interests and behaviour, or you let Meta&apos;s
          algorithm find people who look like your best customers.
        </p>
        <p>
          Your ad has to earn attention in a feed of friends, videos and news.
          Creative (the image, video and first line of copy) matters far more
          than on Google. In return, you reach people before they start
          comparing options, and often at a lower cost per lead.
        </p>

        <h3>What this means in practice</h3>
        <ul>
          <li>
            <strong>Google</strong> is a vending machine for demand that already
            exists. If nobody searches for your service, Google has little to
            sell you.
          </li>
          <li>
            <strong>Meta</strong> is a shop window on a busy high street. People
            walking past did not plan to buy, but the right display makes them
            stop.
          </li>
          <li>
            Your budget should follow the behaviour of your customers, not the
            platform you personally use most.
          </li>
        </ul>

        <h3>Decision table: search intent vs discovery</h3>
        <p>
          Use this table to see which platform matches your situation. Where
          most of your answers sit in one column, start there.
        </p>
        <DataTable
          headers={["Factor", "Google Ads (search intent)", "Meta Ads (discovery)"]}
          rows={[
            ["How customers find you", "They search for a service or product", "They see your ad while scrolling"],
            ["Buyer mindset", "Ready to act, comparing providers", "Not yet looking, open to ideas"],
            ["Best for", "Urgent, high-value or high-intent services", "Visual products, offers, events, new ideas"],
            ["Typical cost", "Higher cost per click, often higher-value leads", "Lower cost per click and per lead"],
            ["Speed to first enquiry", "Often within days", "Usually needs a few weeks of testing creative"],
            ["What drives results", "Keywords, landing page, Quality Score", "Creative, offer, audience signals"],
            ["Local targeting", "Radius or postcode plus local search terms", "Radius or postcode plus demographic and interest layers"],
            ["Creative effort", "Low: text ads and extensions", "High: images, video, regular refreshes"],
            ["Remarketing", "Good (Display, YouTube)", "Excellent (Facebook and Instagram feeds)"],
            ["Main risk", "Paying for irrelevant searches", "Paying for attention that never converts"],
          ]}
        />
        <p>
          <strong>Rule of thumb:</strong> if a customer would type your service
          into Google within an hour of needing it, start with Google. If they
          would only buy after seeing it, start with Meta.
        </p>
      </section>

      <section>
        <h2>How much do Google Ads and Facebook Ads cost in the UK?</h2>
        <p>
          Meta leads are usually cheaper; Google leads are usually closer to a
          sale. Here are the best available 2026 benchmarks.
        </p>
        <DataTable
          headers={["Metric (2026)", "Google Ads (Search)", "Meta Ads (lead campaigns)"]}
          rows={[
            ["Average cost per lead", "$66.69 (about £49)", "$27.39 (about £20)"],
            ["Average conversion rate", "8.18%", "8.54%"],
            ["Average cost per click", "$5.42 (about £4.00)", "Typically far lower than search"],
            ["Industries where Meta leads cost less", "—", "13 of 14 tracked"],
          ]}
          caption={
            <>
              Source:{" "}
              <Source href={SOURCES.wordstreamConversion}>
                WordStream by LocaliQ conversion benchmarks
              </Source>{" "}
              and{" "}
              <Source href={SOURCES.wordstreamGoogle}>2026 Google Ads benchmarks</Source>.
              These are US campaign figures; sterling conversions are
              approximate.
            </>
          }
        />
        <p>
          <strong>A caveat on UK data.</strong> There is no credible UK-wide
          average cost per click. Independent UK researcher Whito notes that the
          best benchmark data is American, so treat these numbers as direction,
          not a forecast (
          <Source href={SOURCES.whito}>Whito, UK PPC statistics 2026</Source>).
          Your real cost depends on your sector, location and keywords.
        </p>

        <h3>Three cost facts UK businesses often miss</h3>
        <ol>
          <li>
            <strong>Prices are rising.</strong> 38% of UK businesses saw their
            cost per click rise in the past year (
            <Source href={SOURCES.whito}>LOCALiQ UK, via Whito</Source>).
          </li>
          <li>
            <strong>Meta now adds a 2% UK location fee.</strong> Since 1 July
            2026, Meta passes the UK Digital Services Tax on to advertisers,
            based on where ads are shown. Google already charges a similar
            pass-through fee, so the gap between the platforms has not changed (
            <Source href={SOURCES.searchEngineLand}>Search Engine Land</Source>).
          </li>
          <li>
            <strong>Cheap leads are not cheap customers.</strong> A Meta lead may
            cost a third of a Google lead, but if it converts to a sale at a
            third of the rate, you have saved nothing. Always compare cost per
            customer, not cost per click.
          </li>
        </ol>

        <h3>How much should a small business spend?</h3>
        <p>
          As a starting point, plan for enough budget to get at least 50 to 100
          clicks a month per campaign, so you have data to judge. For most local
          service businesses that means roughly £500 to £1,500 a month in ad
          spend on Google, or £300 to £800 on Meta for an initial test. UK
          agencies typically charge around £300 to £800 a month to manage small
          accounts (
          <Source href={SOURCES.whito}>agency ranges compiled by Whito</Source>).
        </p>
      </section>

      <section>
        <h2>Which is better, Google Ads or Facebook Ads? Verdicts by business type</h2>
        <p>
          The better platform is the one that matches how your customers buy.
          These verdicts reflect the patterns we see across the{" "}
          <Link href="/industries">industries we work with</Link> and the 2026
          benchmarks above.
        </p>
        <DataTable
          headers={["Business type", "Start with", "Use Google if…", "Use Meta if…"]}
          rows={[
            ["Emergency trades (plumbers, electricians, locksmiths, roofers)", <strong key="v">Google</strong>, "Customers search when something breaks and call the first credible result", "You want to stay known locally for non-urgent work such as boiler servicing"],
            ["Home improvement (kitchens, landscaping, windows, extensions)", <strong key="v">Both</strong>, "People search for quotes once the project is planned", "You can show before-and-after photos to homeowners months before they decide"],
            ["Dentists, physios and private clinics", <strong key="v">Google</strong>, "You want patients searching for a named treatment or “near me”", "You promote cosmetic treatments, new-patient offers or a new clinic"],
            ["Hair, beauty and aesthetics salons", <strong key="v">Meta</strong>, "Your area has search volume for specific treatments and you have spare chair time", "Your work is visual and bookings come from people who see results first"],
            ["Restaurants, cafés and hospitality", <strong key="v">Meta</strong>, "Tourists or visitors search “best brunch near me”", "You run events, set menus or seasonal offers aimed at locals"],
            ["Solicitors, accountants and financial advisers", <strong key="v">Google</strong>, "Clients search for a specific problem, such as “divorce solicitor Manchester”", "You run seminars or lead magnets, within your regulator’s ad rules"],
            ["Estate agents and lettings", <strong key="v">Meta</strong>, "Landlords or sellers search for valuations", "You want valuation leads from local homeowners at low cost"],
            ["Gyms, fitness studios and classes", <strong key="v">Meta</strong>, "People search for a class type in your town", "You sell trials, challenges or community, which suit video ads"],
            ["Ecommerce and independent retail", <strong key="v">Both</strong>, "Customers search for products by name (use Shopping ads)", "Your products are new, visual or impulse-friendly"],
            ["B2B and niche services", <strong key="v">Google</strong>, "Buyers search for your solution by name", "You have a tightly defined audience and a strong guide or offer"],
          ]}
        />

        <h3>What the data says behind the verdicts</h3>
        <ul>
          <li>
            <strong>Real estate</strong> shows the biggest gap: Google leads
            averaged $102.51, against $13.74 on Facebook (
            <Source href={SOURCES.wordstreamConversion}>WordStream</Source>).
          </li>
          <li>
            <strong>Home improvement</strong> leads cost about half as much on
            Meta ($42.95 vs $90.92 on Google), but they are earlier in the
            buying journey.
          </li>
          <li>
            <strong>Beauty and personal care</strong> is the exception: Meta
            leads ($50.91) cost more than Google leads ($39.25). Strong creative
            still makes Meta the better starting point for most salons, but test
            both.
          </li>
          <li>
            <strong>Legal services</strong> have the highest Google cost per
            lead ($131.63), yet one new client can be worth thousands. High lead
            cost is fine when customer value is higher.
          </li>
        </ul>
        <p>
          The verdict is a starting point, not a rule. If you want a verdict
          based on your own numbers, our Google Ads and Meta Ads specialists can
          review them on a <Link href="/contact">strategy call</Link>.
        </p>
      </section>

      <section>
        <h2>Meta Ads for local business vs Google: winning in your town</h2>
        <p>
          Both platforms can target a few miles around your premises, but they
          reach local customers in different ways.
        </p>

        <h3>Local Google Ads</h3>
        <ul>
          <li>
            <strong>Target by radius or postcode district.</strong> A Bolton
            business might target BL1 to BL7 plus nearby Bury and Wigan, rather
            than all of Greater Manchester.
          </li>
          <li>
            <strong>Bid on local terms.</strong> Searches that include a town
            name or &ldquo;near me&rdquo; show clear local intent.
          </li>
          <li>
            <strong>Link your Google Business Profile.</strong> Location assets
            show your address, distance and reviews in the ad. A strong profile
            with recent reviews improves click-through and trust; see our guide
            to <Link href="/blog/seo-for-small-business-uk">local SEO basics</Link>.
          </li>
          <li>
            <strong>Use call ads and call tracking</strong> if most of your
            customers phone rather than fill in forms.
          </li>
        </ul>

        <h3>Local Meta Ads</h3>
        <ul>
          <li>
            <strong>Draw a tight radius.</strong> Two to ten miles works for
            most service businesses. Wider areas dilute budget.
          </li>
          <li>
            <strong>Show local proof.</strong> Recognisable streets, your team,
            your van, real customer photos. Local faces outperform stock
            imagery.
          </li>
          <li>
            <strong>Use lead forms or click-to-message ads.</strong> Instant
            forms and WhatsApp or Messenger ads cut friction for people on their
            phones.
          </li>
          <li>
            <strong>Retarget website visitors and Instagram engagers</strong> so
            people who found you on Google see you again on Meta.
          </li>
        </ul>

        <h3>Get ready for ads in AI search</h3>
        <p>
          AI Overviews now appear on almost 40% of UK searches, up from about
          14% in August 2025 (
          <Source href={SOURCES.adthena}>Adthena, June 2026</Source>).
          Advertisers cannot target or opt out of placements around these
          answers directly; Google picks ads from existing campaigns based on
          relevance and asset quality. Clear service pages, accurate business
          details and strong ad assets help you show up whether customers ask
          Google, ChatGPT or another AI assistant.
        </p>
      </section>

      <section>
        <h2>Should you run Google Ads and Meta Ads together?</h2>
        <p>
          Yes, once one platform is profitable. Running both too early splits a
          small budget so thinly that neither gets enough data to work.
        </p>

        <h3>A four-stage budget framework</h3>
        <ol>
          <li>
            <strong>Prove one channel (months 1 to 3).</strong> Put 100% of your
            budget on the platform your verdict points to. Track every enquiry
            and work out your cost per customer.
          </li>
          <li>
            <strong>Add the second channel small (months 3 to 6).</strong> Move
            20 to 30% of budget to the other platform. Start with retargeting
            people who already visited your site.
          </li>
          <li>
            <strong>Shift towards whatever wins.</strong> Review cost per
            customer monthly, not cost per click. Move budget to the cheaper
            source of paying customers.
          </li>
          <li>
            <strong>Scale what works.</strong> Increase spend only on campaigns
            with a known, profitable cost per customer. Raise budgets by about
            20% at a time so the algorithms can adjust.
          </li>
        </ol>

        <h3>How the two platforms help each other</h3>
        <p>
          Meta builds awareness, so more people later search for your business
          name on Google. Google captures that search, and your site visitors
          can then be retargeted on Instagram and Facebook. In practice, a mixed
          account often lowers costs on both sides over time.
        </p>
        <p>
          <strong>Illustrative example:</strong> a kitchen fitter in Bolton with
          £1,500 a month might spend £1,050 (70%) on Google Search for
          &ldquo;kitchen fitters near me&rdquo; and quote searches, and £450
          (30%) on Meta showing finished kitchens to homeowners within eight
          miles, plus retargeting.
        </p>
        <p>
          For the wider picture of how paid ads fit with SEO, reviews and
          content, see <Link href="/services-section">our services</Link>.
        </p>
      </section>

      <section>
        <h2>PPC for small business UK: five mistakes that waste budget</h2>
        <p>
          Most wasted ad spend comes from setup and tracking, not from choosing
          the wrong platform.
        </p>
        <ol>
          <li>
            <strong>No conversion tracking.</strong> If you cannot see which
            clicks became calls, forms or bookings, you cannot tell what works.
            Set up the Google tag, the Meta Pixel and the Conversions API, and
            track phone calls.
          </li>
          <li>
            <strong>Broad keywords without negatives.</strong> &ldquo;Plumber&rdquo;
            can match &ldquo;plumber salary&rdquo; and &ldquo;plumbing
            course&rdquo;. Review your search terms report weekly and add
            negative keywords.
          </li>
          <li>
            <strong>Sending ads to the home page.</strong> Each ad should land on
            a page about that exact service, with a visible phone number and a
            short form.
          </li>
          <li>
            <strong>Judging Meta in week one.</strong> Meta&apos;s algorithm
            needs time and conversion data to learn. Give a campaign two to four
            weeks and refresh creative before deciding.
          </li>
          <li>
            <strong>Optimising for cheap clicks.</strong> Measure cost per
            customer and return on ad spend. A £6 Google click that books a
            £3,000 kitchen beats a 40p Facebook click that never calls.
          </li>
        </ol>

        <h3>Five numbers to check every month</h3>
        <ul>
          <li>Cost per lead, by platform</li>
          <li>Lead-to-customer rate, by platform</li>
          <li>Cost per customer (ad spend plus management fee, divided by customers won)</li>
          <li>Average customer value</li>
          <li>Return on ad spend (revenue divided by ad spend)</li>
        </ul>
        <p>
          Not sure your tracking is set up properly? A{" "}
          <Link href="/growth-audit">free Growth Audit</Link> checks your
          website, Google visibility and enquiry handling before you spend more
          on ads.
        </p>
      </section>

      <section>
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {googleVsMetaFaqs.map(({ question, answer }) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="article-cta">
          <h3>Not sure where your budget should go? Book an ads strategy call</h3>
          <p>
            The right split between Google and Meta depends on your services,
            your area and what a customer is worth to you. On a free ads
            strategy call, a WellRanked specialist will look at how customers in
            your area search for and discover businesses like yours, recommend
            where to start (Google, Meta or both), and suggest a realistic
            starting budget and the numbers to track.
          </p>
          <p>
            We manage Google Ads and Meta Ads on flexible monthly packages, with
            ad spend billed separately.
          </p>
          <Link href="/contact" data-plain>
            Book your ads strategy call
          </Link>
        </div>
      </section>

      <section>
        <h2>Sources</h2>
        <ul>
          <li>
            <Source href={SOURCES.wordstreamConversion}>
              WordStream by LocaliQ: conversion rate and cost per lead benchmarks (Google and Facebook)
            </Source>
          </li>
          <li>
            <Source href={SOURCES.wordstreamGoogle}>
              WordStream by LocaliQ: 2026 Google Ads benchmarks
            </Source>
          </li>
          <li>
            <Source href={SOURCES.whito}>
              Whito: UK Google Ads and PPC statistics 2026 (CMA, LOCALiQ UK and agency fee data)
            </Source>
          </li>
          <li>
            <Source href={SOURCES.searchEngineLand}>
              Search Engine Land: Meta passes European digital taxes to advertisers
            </Source>
          </li>
          <li>
            <Source href={SOURCES.adthena}>
              Adthena: AI Overview ads and what advertisers can control
            </Source>
          </li>
        </ul>
      </section>
    </>
  );
}
