export type IndustryPageData = {
  slug: string;
  name: string;
  title: string;
  accent: string;
  summary: string;
  projectSlugs: readonly string[];
  challenges: readonly { title: string; copy: string }[];
  services: readonly { name: string; href: string; copy: string }[];
  approach?: readonly { title: string; copy: string }[];
  trades?: readonly { label: string; href: string }[];
  faqs?: readonly { question: string; answer: string }[];
};

export const stoneWorktopsIndustry: IndustryPageData = {
  slug: "stone-worktops",
  name: "Stone & Worktop Companies",
  title: "Websites, SEO & Ads",
  accent: "for Stone & Worktop Companies.",
  summary: "Digital experiences built around how customers discover materials, compare finishes and request a worktop quote. WD Marketing connects useful catalogues, London search visibility, advertising and enquiry tracking.",
  projectSlugs: ["sma-marble", "stone-pro-worktops", "london-marble-stone", "marble-stone-polishing"],
  challenges: [
    { title: "Too many colours, no clear path to a quote", copy: "Material ranges, swatches and finishes need a structured browsing journey, with a clear route to a sample or detailed estimate." },
    { title: "A showroom and a website serving different needs", copy: "Customers may start on Google, compare surfaces on mobile and then arrange a visit. The website should make each next step clear." },
    { title: "Enquiries without useful context", copy: "A relevant landing page and well-structured form can make it easier to identify the material and work requested before following up." },
  ],
  services: [
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Responsive product and service journeys that help buyers compare surfaces and request quotes." },
    { name: "SEO & Organic Growth", href: "/services/seo", copy: "Clear material, service and location pages based on genuine buyer questions." },
    { name: "Paid Acquisition", href: "/services/paid-acquisition", copy: "Relevant adverts aligned with landing pages and meaningful customer actions." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "GA4, GTM and enquiry tracking so activity is measured rather than assumed." },
  ],
};

export const tradesIndustry: IndustryPageData = {
  slug: "trades",
  name: "Tradespeople & Contractors",
  title: "SEO, Websites & Ads",
  accent: "for Tradesmen in London & the UK.",
  summary: "Search visibility, call-first websites and adverts for roofers, builders, painters, kitchen and bathroom fitters and other trades. Built by a London specialist who has already delivered work for these businesses, with calls and quote requests tracked back to where they came from.",
  projectSlugs: ["mb-legacy-roofing", "bunyan-london", "classic-kitchens-bathrooms-crm", "prestige-painters", "km-capital-roofing", "floor-care-london"],
  challenges: [
    { title: "Ranking in the areas you actually cover", copy: "Most trade searches are local and urgent. Google needs clear service and area signals, a complete Business Profile and genuine reviews before it shows you above the directories." },
    { title: "A website that rings, not just one that looks good", copy: "Homeowners usually search on a phone. Click-to-call, fast pages, photos of real jobs and a short quote form matter more than decoration." },
    { title: "Leads you cannot trace", copy: "Calls, WhatsApp messages and form enquiries arrive from Google, Meta and directories. Without tracking, you cannot tell which channel is paying for itself." },
  ],
  approach: [
    { title: "SEO for tradesmen", copy: "Service pages for the jobs you want more of, area pages only where you genuinely work, Google Business Profile improvements and a simple routine for collecting reviews. Technical foundations come first: fast, indexable pages with accurate structured data. The aim is to appear in the map pack and organic results for searches such as “roofer near me” or “kitchen fitter in Croydon”, rather than depending on paid directories." },
    { title: "Web design for tradesmen", copy: "Mobile-first pages built around the call and the quote: phone and WhatsApp always within reach, photos of real projects, the areas you cover, accreditations you actually hold, and a short form that asks for the details you need to price the job. Sites are built for speed, either in modern code or as a lean WordPress build when you want to edit pages yourself." },
    { title: "Google Ads and Meta Ads for trades", copy: "Search ads for high-intent jobs and Meta lead ads for visual work such as kitchens, worktops and renovations. Each campaign points to a matching landing page, and new leads can be sent straight to WhatsApp so you can call back while the customer is still comparing quotes." },
    { title: "Tracking every call and quote", copy: "GA4, Google Tag Manager and enquiry tracking show which searches, adverts and pages produced real enquiries. Where it helps, leads flow into a custom dashboard instead of another monthly CRM subscription, as built for Classic Kitchens & Bathrooms." },
  ],
  trades: [
    { label: "Roofing", href: "/work/mb-legacy-roofing" },
    { label: "Building & renovation", href: "/work/bunyan-london" },
    { label: "Painting & decorating", href: "/work/prestige-painters" },
    { label: "Kitchens & bathrooms", href: "/work/classic-kitchens-bathrooms-crm" },
    { label: "Bathroom tiling", href: "/work/tim-paints-tiles" },
    { label: "Floor cleaning & restoration", href: "/work/floor-care-london" },
    { label: "Stone & worktops", href: "/industries/stone-worktops" },
  ],
  services: [
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Call-first, mobile pages that turn local searches into quote requests." },
    { name: "Local SEO London", href: "/services/local-seo-london", copy: "Google Business Profile, reviews and service pages for the places you work." },
    { name: "Meta Ads", href: "/services/meta-ads", copy: "Lead adverts for visual trades, with instant alerts so no enquiry waits." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "GA4, GTM and enquiry tracking so you know which channel brings the work." },
  ],
  faqs: [
    { question: "Do you work with tradespeople outside London?", answer: "Yes. WD Marketing is based in London and most clients are in London and the South East, but SEO, websites and adverts can be delivered for trades anywhere in the UK. Local SEO is always built around the areas you actually serve." },
    { question: "How long does SEO take for a trade business?", answer: "It depends on the competition in your area and where your website starts from. Fixing technical issues, your Google Business Profile and core service pages can show movement within a few months; competitive city searches take longer. You see rankings, calls and enquiries reported, not just traffic." },
    { question: "Do I need a new website before doing SEO or ads?", answer: "Not always. If your current site is fast, indexable and makes calling easy, it can be improved. If it is slow or hard to update, a rebuild is often cheaper than paying for traffic that does not convert." },
    { question: "Should I rely on Checkatrade or MyBuilder instead?", answer: "Directories can bring work, but you pay for leads or membership and appear next to competing trades on the same page. Your own website, Business Profile and reviews build an asset you keep. Many trades use both while their own search visibility grows." },
    { question: "How much does it cost?", answer: "Scope comes before price. After a short call about your trade, the areas you cover and your current website, you receive a written proposal with the scope and cost before any work starts." },
  ],
};
