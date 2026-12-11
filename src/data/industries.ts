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
  campaigns?: readonly { label: string; kind: string; metrics: readonly { value: string; label: string }[]; copy: string }[];
  campaignNote?: string;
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
  approach: [
    { title: "Material catalogues that lead to a quote", copy: "Quartz, granite, marble, porcelain and sintered stone organised the way customers compare them: by colour, finish, price band and use. Every colour page links to a sample, a showroom visit or a quote request, so browsing turns into an enquiry rather than a dead end. For SMA Marble and Stone Pro Worktops, the catalogue and the quote journey were planned together." },
    { title: "Meta lead ads for worktop buyers", copy: "Worktops are bought on looks, which suits Facebook and Instagram. Campaigns use real installation photos and a short lead form that asks for kitchen size, material preference and postcode. The recorded campaigns below generated form leads at £6.06 and £8.37 per lead; those figures describe those campaigns only, not a forecast." },
    { title: "Local SEO for stone and worktop companies", copy: "Separate pages for the materials and services you want more of, such as quartz worktops, granite worktops, templating and fitting, and stone restoration, plus a complete Google Business Profile and genuine reviews. Area pages are added only where you genuinely install." },
    { title: "Fast follow-up and tracking", copy: "Worktop leads cool quickly once a customer has two other quotes. New enquiries can be sent straight to WhatsApp or a lead dashboard, and GA4 and Google Tag Manager record which colours, pages and adverts produced real quote requests." },
  ],
  campaigns: [
    { label: "London quartz worktops", kind: "Meta lead generation", metrics: [{ value: "344", label: "Meta form leads" }, { value: "£6.06", label: "Cost per form lead" }, { value: "£2,082.96", label: "Recorded spend" }], copy: "A London-focused worktops campaign recorded 344 Meta-reported form leads at an average £6.06 per lead across the campaign period." },
    { label: "Prime Stone Worktops", kind: "Meta form leads", metrics: [{ value: "161", label: "Meta form leads" }, { value: "£8.37", label: "Cost per form lead" }, { value: "£1,348.14", label: "Recorded spend" }], copy: "This campaign recorded 161 Meta form leads at £8.37 per lead. Different offers, audiences and creative produce different economics." },
  ],
  campaignNote: "Figures are historical Meta Ads Manager metrics from the relevant advertising accounts. Form leads are platform-reported leads, not confirmed sales, and they are not a forecast or guarantee for another business.",
  trades: [
    { label: "SMA Marble case study", href: "/work/sma-marble" },
    { label: "Stone Pro Worktops case study", href: "/work/stone-pro-worktops" },
    { label: "Meta Ads for lead generation", href: "/services/meta-ads" },
    { label: "Kitchen & bathroom companies", href: "/industries/kitchens-bathrooms" },
    { label: "Floor restoration: FloorCare London", href: "/work/floor-care-london" },
  ],
  faqs: [
    { question: "What is the best way to get worktop leads?", answer: "For most worktop companies it is a combination: Meta lead ads with real installation photos for people planning a kitchen, a Google Business Profile with genuine reviews for local searches, and a website where every colour or material page leads to a quote. Calling back quickly matters as much as the lead source." },
    { question: "Should my website show prices for quartz and granite worktops?", answer: "Exact prices depend on size, edges, cut-outs and fitting, but price bands or a starting price per material help customers qualify themselves and reduce time spent on enquiries that were never a fit. Many stone companies show bands and ask for measurements in the quote form." },
    { question: "Can you import my supplier's slab catalogue into my website?", answer: "Usually, yes. Slab and colour data can often be imported from supplier files or PDFs and kept up to date, so customers can browse hundreds of colours without each one being entered by hand. The approach depends on the format your supplier provides." },
    { question: "Do Meta ads work for stone and worktop companies?", answer: "They can, because the product is visual and buyers often browse ideas before they search. The recorded campaigns on this page produced form leads at £6.06 and £8.37 per lead. Lead quality should still be judged by templates booked and jobs won, not by cost per lead alone." },
    { question: "Do you work with stone companies outside London?", answer: "Yes. Most of the stone and worktop work so far has been for London companies, but websites, SEO and advertising can be delivered for stone businesses anywhere in the UK, built around the areas you actually install." },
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
    { label: "Building & construction", href: "/industries/construction" },
    { label: "Painting & decorating", href: "/work/prestige-painters" },
    { label: "Kitchens & bathrooms", href: "/industries/kitchens-bathrooms" },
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
    { question: "How much does it cost?", answer: "Websites start from £350 for up to five pages, or from £40 a month for design and maintenance (hosting not included). Google Ads management is £400 a month and Meta Ads management starts from £350 a month, with ad spend paid directly to Google or Meta. Full details are on the pricing page, and every project gets a written scope before work starts." },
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

export const kitchensBathroomsIndustry: IndustryPageData = {
  slug: "kitchens-bathrooms",
  name: "Kitchen & Bathroom Companies",
  title: "Digital Marketing",
  accent: "for Kitchen & Bathroom Fitters.",
  summary: "Websites, local SEO, Meta lead ads and a lead dashboard for kitchen fitters, bathroom fitters and worktop companies in London and the UK. Built by a specialist who has already delivered a custom CRM for a London kitchen and bathroom company and quote-led websites for worktop and bathroom businesses.",
  projectSlugs: ["classic-kitchens-bathrooms-crm", "tim-paints-tiles", "stone-pro-worktops", "sma-marble"],
  challenges: [
    { title: "High-value jobs, long decisions", copy: "A new kitchen or bathroom is planned over weeks. Customers compare photos, finishes and reviews several times before they ask for a quote, so the website has to keep working long after the first visit." },
    { title: "Leads scattered across too many places", copy: "Enquiries arrive through the website, Facebook and Instagram lead forms, WhatsApp and phone calls. When nobody owns the follow-up, warm leads go cold before a designer visits." },
    { title: "Showing the work without slowing the site", copy: "Kitchen and bathroom buyers want to see finished projects, but large galleries can make pages slow on a phone. Images need to be prepared properly, not just uploaded." },
  ],
  approach: [
    { title: "Meta lead ads for visual work", copy: "Kitchens and bathrooms sell on pictures, which makes Facebook and Instagram lead ads a strong fit. Each campaign uses real project photos, a short lead form with the questions you need to price the job, and an instant alert so you can call back while the customer is still comparing quotes." },
    { title: "One dashboard for every lead", copy: "For Classic Kitchens & Bathrooms, WD Marketing built a private CRM that pulls in Meta lead ads and website enquiries, puts WhatsApp, calls, SMS and email on each customer profile, and moves every job from first contact to quotation, invoice and installation, without a monthly CRM licence." },
    { title: "SEO for kitchen and bathroom companies", copy: "Separate pages for fitted kitchens, bathroom renovations, worktops and the areas you genuinely cover, plus a complete Google Business Profile and a routine for collecting genuine reviews. The goal is to be found when someone searches for a kitchen fitter or bathroom renovation near them, not only when they already know your name." },
    { title: "A website that books the survey", copy: "Fast, mobile-first pages with finished projects, clear steps from design to installation, and a quote form that captures room size, style and timing. Calls, WhatsApp messages and form enquiries are tracked so you can see which channel brings the work." },
  ],
  trades: [
    { label: "Classic Kitchens & Bathrooms CRM case study", href: "/work/classic-kitchens-bathrooms-crm" },
    { label: "TIM bathroom renovation landing page", href: "/work/tim-paints-tiles" },
    { label: "Stone & worktop companies", href: "/industries/stone-worktops" },
    { label: "All trades & contractors", href: "/industries/trades" },
    { label: "Meta Ads", href: "/services/meta-ads" },
  ],
  services: [
    { name: "Meta Ads", href: "/services/meta-ads", copy: "Lead ads built on real project photos, with instant alerts." },
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Project-led websites with a quote form that captures the details." },
    { name: "Local SEO London", href: "/services/local-seo-london", copy: "Business Profile, reviews and service pages for the areas you cover." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "Lead dashboards, GA4 and tracking so every enquiry is followed up." },
  ],
  faqs: [
    { question: "What is the best way to get kitchen fitting leads?", answer: "For most kitchen fitters it is a mix: Meta lead ads to reach people who are planning a new kitchen, a Google Business Profile with genuine reviews for local searches, and a website that shows finished projects and makes requesting a quote easy. Fast follow-up matters as much as the lead source." },
    { question: "Do Facebook and Instagram ads work for kitchen and bathroom companies?", answer: "They can work well because the work is visual and the customer is often browsing ideas before searching. The adverts need real project photos, a lead form that asks the right questions and someone who calls back quickly. Lead quality should be judged by surveys booked, not by cost per lead alone." },
    { question: "Do I need a CRM for my kitchen or bathroom business?", answer: "If leads come from several places and more than one person follows them up, a simple system helps. That can be an existing CRM or a custom dashboard like the one built for Classic Kitchens & Bathrooms. The right choice depends on how many leads you handle and how you sell." },
    { question: "Can you work with my existing website?", answer: "Often, yes. If the current site is fast and easy to update, adding project pages, a better quote form and tracking may be enough. If it is slow or hard to change, a rebuild is usually the better investment before paying for advertising." },
    { question: "Do you work with kitchen and bathroom companies outside London?", answer: "Yes. WD Marketing is based in London, but websites, SEO, Meta Ads and lead systems can be delivered for companies anywhere in the UK. Local SEO is always built around the areas you actually serve." },
  ],
};

export const constructionIndustry: IndustryPageData = {
  slug: "construction",
  name: "Construction & Building Companies",
  title: "SEO & Marketing",
  accent: "for Construction Companies and Builders.",
  summary: "SEO, quote-first websites and Google Ads for builders, renovation contractors and construction companies in London and the UK. Built by a specialist who has already delivered a London building and renovation website, with enquiries tracked back to where they came from.",
  projectSlugs: ["bunyan-london", "mb-legacy-roofing", "prestige-painters"],
  challenges: [
    { title: "Every project type is searched separately", copy: "Extensions, loft conversions, refurbishments, new builds and structural work each have their own searches. A single “our services” page rarely ranks for any of them." },
    { title: "Trust has to be earned before the site visit", copy: "Building projects are expensive and slow to reverse. Customers look for finished work, a clear process, insurance and accreditations you genuinely hold before they let a builder quote." },
    { title: "Small jobs crowd out the right ones", copy: "Without clear pages and qualifying questions, a builder can spend days pricing work that was never a fit. The website should attract and filter for the projects you want." },
  ],
  approach: [
    { title: "SEO for construction companies", copy: "One page for each type of project you want more of, with real photos, the areas you cover and a clear next step. Technical foundations come first: fast, indexable pages, accurate business details and structured data that matches what is on the page. Area pages are added only where you genuinely work." },
    { title: "Web design for builders", copy: "A quote-first website that explains how a project runs from survey to handover, shows finished work, and asks for the details you need before a site visit: project type, postcode, budget range and timing. On mobile, calling stays one tap away, as with the click-to-call actions and sticky contact bar on the Bunyan London build." },
    { title: "Local search and reviews", copy: "A complete Google Business Profile with the right categories, consistent business details across the web and a simple routine for collecting genuine reviews after each project. These are the signals behind the map pack for searches such as builders or extension contractors near me." },
    { title: "Google Ads with tracked enquiries", copy: "Search campaigns for high-value project types, each pointing at its matching page, with calls and forms tracked through GA4 and Google Tag Manager. You see which searches and pages produce real quote requests, not just clicks." },
  ],
  trades: [
    { label: "Bunyan London case study", href: "/work/bunyan-london" },
    { label: "Roofing companies", href: "/industries/roofing" },
    { label: "Kitchen & bathroom companies", href: "/industries/kitchens-bathrooms" },
    { label: "All trades & contractors", href: "/industries/trades" },
  ],
  services: [
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Quote-first construction websites with a page for each project type." },
    { name: "SEO & Organic Growth", href: "/services/seo", copy: "Project and service pages based on how customers actually search." },
    { name: "Paid Acquisition", href: "/services/paid-acquisition", copy: "Google Ads for high-value projects, pointed at matching pages." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "GA4, GTM and enquiry tracking so you know what brings the work." },
  ],
  faqs: [
    { question: "How can a construction company get more leads online?", answer: "Start with the basics that decide trust: a fast website with a page for each project type, real photos of finished work, a complete Google Business Profile and genuine reviews. Google Ads can add enquiries for specific high-value projects while organic visibility grows." },
    { question: "How long does SEO take for builders?", answer: "It depends on the competition in your area and where your website starts from. Technical fixes, the Business Profile and core project pages can show movement within a few months; competitive London searches take longer. You see rankings and enquiries reported, not just traffic." },
    { question: "Should builders use Checkatrade or their own website?", answer: "Directories can bring work, but you pay for membership or leads and appear beside competitors. Your own website, Business Profile and reviews build an asset you keep. Many builders use both while their own search visibility grows." },
    { question: "What should a builder's website include?", answer: "Clear project types, finished work with real photos, the areas you cover, how a project runs from survey to handover, accreditations and insurance you genuinely hold, and a quote form that asks the questions you need before a site visit." },
    { question: "Do you work with construction companies outside London?", answer: "Yes. WD Marketing is based in London, but websites, SEO and Google Ads can be delivered for construction companies anywhere in the UK, always built around the areas you actually serve." },
  ],
};

export const floorStoneRestorationIndustry: IndustryPageData = {
  slug: "flooring-stone-restoration",
  name: "Floor & Stone Restoration Companies",
  title: "Marketing",
  accent: "for Floor & Stone Restoration Companies.",
  summary: "Websites, local SEO and Google Ads for marble restoration, stone polishing and floor grinding companies in London and the UK. Built by a specialist who runs the websites and search campaigns for three London restoration businesses, with every quote request, call and WhatsApp message tracked back to its source.",
  projectSlugs: ["floor-care-london", "london-marble-stone", "marble-stone-polishing"],
  challenges: [
    { title: "Customers search by surface and problem", copy: "People search for terrazzo polishing, travertine restoration, scratched marble or concrete floor grinding, not for a generic “floor services” page. Each surface and treatment needs its own page with real before-and-after photos." },
    { title: "Paid clicks are expensive and easy to waste", copy: "Restoration keywords in London cost several pounds a click and attract cleaners, DIY product searches and jobs you do not do. Without tight negatives and matching landing pages, budget goes on people who were never going to book." },
    { title: "Most enquiries never fill in a form", copy: "Restoration customers call or send WhatsApp photos of the floor. If only the form is tracked, Google Ads learns from a fraction of the real enquiries and the reports undercount what the website produces." },
  ],
  approach: [
    { title: "A page for every surface and treatment", copy: "Separate pages for marble polishing, stone sealing, crack and chip repair, terrazzo restoration, concrete grinding and the other work you want more of, each with real photos and a clear way to request an assessment. Area pages are added only where you genuinely work, as with the Ilford, Romford, Hornchurch and Loughton pages on the Marble & Stone Polishing site." },
    { title: "Migrations that keep your search history", copy: "Many restoration companies sit on old WordPress sites with years of ranking URLs. We move them to fast static builds without losing a page: every address Google knows is kept or redirected in one step. The London Marble Stone rebuild kept all 167 URLs that existed before the move." },
    { title: "Google Ads that only pay for real restoration jobs", copy: "Campaigns split by surface and treatment, each pointing at its matching page, with negative keywords for cleaning products, DIY and services you do not offer, and a schedule that matches when you answer the phone. Related brands in the same market can run side by side without competing, each with its own conversion goal and Google Business Profile." },
    { title: "Every call, WhatsApp and form counted once", copy: "Quote forms count a conversion only after the server confirms delivery. Phone, WhatsApp and email taps are tracked as separate actions, and calls from the ad itself are linked to their own conversion. Consent Mode v2 keeps measurement working without tracking visitors who decline cookies." },
  ],
  trades: [
    { label: "FloorCare London case study", href: "/work/floor-care-london" },
    { label: "London Marble Stone case study", href: "/work/london-marble-stone" },
    { label: "Marble & Stone Polishing case study", href: "/work/marble-stone-polishing" },
    { label: "Stone & worktop companies", href: "/industries/stone-worktops" },
    { label: "All trades & contractors", href: "/industries/trades" },
  ],
  services: [
    { name: "Web Design & Conversion", href: "/services/web-conversion", copy: "Fast restoration websites with a page for every surface and treatment." },
    { name: "Local SEO London", href: "/services/local-seo-london", copy: "Business Profile, reviews and area pages where you really work." },
    { name: "Paid Acquisition", href: "/services/paid-acquisition", copy: "Google Ads for restoration jobs, with tight negatives and matching pages." },
    { name: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "GTM, Consent Mode and conversion tracking for calls, WhatsApp and forms." },
  ],
  faqs: [
    { question: "How do floor restoration companies get more enquiries from Google?", answer: "A page for each surface and treatment you want more of, real before-and-after photos, a complete Google Business Profile with genuine reviews, and a website that makes calling or sending WhatsApp photos easy on a phone. Google Ads can add enquiries for specific high-value jobs while organic visibility grows." },
    { question: "Should I track calls and WhatsApp messages, not just the form?", answer: "Yes. Most restoration customers call or send photos on WhatsApp. If only the form is tracked, Google Ads optimises on a small share of your real enquiries and the reports make the website look weaker than it is. Each contact method should be a separate conversion, counted once." },
    { question: "Can two related restoration brands advertise in the same area?", answer: "Yes, if they are set up properly. Each brand needs its own website, Google Business Profile, conversion goal and service focus, so one campaign does not bid against or learn from the other." },
    { question: "Will moving my old WordPress site lose my rankings?", answer: "Not if every URL with search history is kept or redirected in one step and the content is carried across. We map the old site from Search Console before the switch and check the new one before it goes live." },
    { question: "Do you work with restoration companies outside London?", answer: "Yes. WD Marketing is based in London, but websites, SEO and Google Ads for floor and stone restoration companies can be delivered anywhere in the UK, built around the areas you actually serve." },
  ],
};
