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
    { label: "Roofing", href: "/industries/roofing" },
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

export const roofingIndustry: IndustryPageData = {
  slug: "roofing",
  name: "Roofing Companies",
  title: "SEO for Roofers",
  accent: "and roofing websites that win local jobs.",
  summary: "Local SEO, fast roofing websites and Google Ads for roofing contractors in London and across the UK. Built by a specialist who has already rebuilt a London roofing company’s website from the ground up, with every call and estimate request tracked.",
  projectSlugs: ["mb-legacy-roofing", "km-capital-roofing"],
  challenges: [
    { title: "Urgent searches go to whoever Google trusts", copy: "Leaks and storm damage send homeowners straight to “roofer near me”. The map pack and the first organic results take most of those calls, so a missing Business Profile or thin service pages hand the job to a competitor." },
    { title: "Directories and lead sites take a cut", copy: "Checkatrade, MyBuilder and lead-generation sites charge per lead or per month and show you beside other roofers. Your own search visibility is the work you do not have to share." },
    { title: "Every job type needs its own page", copy: "Flat roofs, slate and tile repairs, chimney work, guttering and fascias are searched separately. One generic “roofing services” page rarely ranks for any of them." },
  ],
  approach: [
    { title: "Local SEO for roofers", copy: "A complete Google Business Profile with the right categories and service areas, a steady routine for genuine reviews, and consistent business details across the web. These are the signals Google uses to decide which roofers appear in the map pack for searches in your area." },
    { title: "Service pages that match how people search", copy: "Separate pages for the work you want more of, such as flat roof installation, roof repairs, chimney repairs, guttering and fascias, each with real project photos, the areas you cover and a clear way to request an estimate. Area pages are added only where you genuinely work." },
    { title: "A fast roofing website built for phones", copy: "Most roofing enquiries start on a phone, often in a hurry. Click-to-call, WhatsApp, a short estimate form and fast loading come first. In a Google PageSpeed Insights snapshot (September 2026), the MB Legacy Roofing rebuild scored 99 for desktop performance, 90 for mobile and 100 for SEO." },
    { title: "Google Ads and tracking for roofing jobs", copy: "Search campaigns for high-intent jobs such as emergency repairs, pointed at the matching service page, with calls and forms tracked through GA4 and Google Tag Manager. You see which keywords and pages produce real estimate requests, not just clicks." },
  ],
  trades: [
    { label: "MB Legacy Roofing case study", href: "/work/mb-legacy-roofing" },
    { label: "K&M Capital Roofing case study", href: "/work/km-capital-roofing" },
    { label: "All trades & contractors", href: "/industries/trades" },
    { label: "Local SEO London", href: "/services/local-seo-london" },
  ],
  services: [
    { name: "Local SEO London", href: "/services/local-seo-london", copy: "Business Profile, reviews and area signals for the map pack." },
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Fast, call-first roofing websites with one page per job type." },
    { name: "Paid Acquisition", href: "/services/paid-acquisition", copy: "Google Ads for emergency and high-value roofing jobs." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "GA4, GTM and call tracking so you know what brings the work." },
  ],
  faqs: [
    { question: "How do roofers get more leads from Google?", answer: "Three things move the needle most: a complete Google Business Profile with genuine reviews, a separate page for each roofing service you want more of, and a fast website that makes calling easy on a phone. Paid search can add urgent jobs while organic visibility grows." },
    { question: "Is local SEO or Google Ads better for a roofing company?", answer: "They do different jobs. Google Ads can bring calls within days but stop when the budget stops. Local SEO takes longer but keeps working without paying for each click. Most roofing companies benefit from ads for urgent jobs and SEO for long-term growth." },
    { question: "Do I need a page for every area I cover?", answer: "Only for areas where you genuinely work and can show it. Copying the same page for dozens of towns rarely ranks and can hold the rest of the site back. A few honest area pages with real jobs in them are worth more." },
    { question: "Can you improve my existing roofing website instead of rebuilding it?", answer: "Often, yes. If the site is fast and easy to update, adding service pages, fixing technical issues and improving calls to action may be enough. If it is slow or built on a heavy page builder, a rebuild like MB Legacy Roofing’s is usually the better investment." },
    { question: "Do you work with roofers outside London?", answer: "Yes. WD Marketing is based in London, but SEO, websites and Google Ads for roofing companies can be delivered anywhere in the UK. The work is always built around the areas you actually serve." },
  ],
};
