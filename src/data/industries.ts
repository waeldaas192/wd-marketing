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
    { name: "Google Ads & PPC", href: "/services/paid-acquisition", copy: "Relevant adverts aligned with landing pages and meaningful customer actions." },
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
  title: "SEO for roofers",
  accent: "across the UK.",
  summary: "A homeowner with a leak needs a number to call. Someone planning a new roof wants to see similar work. We help roofing companies appear in local searches and make both actions easy on a phone.",
  projectSlugs: ["mb-legacy-roofing", "km-capital-roofing"],
  challenges: [
    { title: "A leak after heavy rain", copy: "Show the areas you can reach, when calls are answered and what details to have ready. Only advertise an emergency service if someone can respond." },
    { title: "A flat roof that keeps failing", copy: "A customer may be unsure whether to repair or replace it. Explain what you look for on a survey and show a similar flat roof you have worked on." },
    { title: "A planned reroof", copy: "For a larger job, show the materials, roof type and scope of a completed project. Make it easy to send the postcode and request a visit." },
  ],
  approach: [
    { title: "Review Google Maps coverage", copy: "We check the services, hours, phone number and areas on your Google Business Profile against the website. We also check the route a customer takes from a map result to a call." },
    { title: "Match roofing keywords to jobs", copy: "We group searches such as ‘flat roof repair’ and ‘new slate roof’ by the work involved. Where the customer needs different information, we recommend separate pages with relevant photographs and a clear next step." },
    { title: "Protect useful pages during a rebuild", copy: "We list the pages that bring in enquiries, keep useful addresses and plan redirects for those that change. On the MB Legacy Roofing rebuild, repairs, replacements and emergency enquiries each needed a clear route." },
    { title: "Connect enquiries to surveys", copy: "We separate taps on a phone link from completed enquiries. Where your records allow, we compare calls and forms with surveys booked, quotes issued and jobs won for each type of roofing work." },
  ],
  trades: [
    { label: "Technical SEO for a rebuild", href: "/services/technical-seo-london" },
    { label: "Improve the survey form", href: "/services/conversion-rate-optimisation" },
    { label: "Marketing for builders", href: "/industries/construction" },
    { label: "Other trades", href: "/industries/trades" },
  ],
  services: [
    { name: "Local SEO for roofers", href: "/services/local-seo-london", copy: "Review your Business Profile and the pages covering the towns you serve." },
    { name: "Roofing websites", href: "/services/web-conversion", copy: "Make repairs easy to call about and planned work easy to book." },
    { name: "Roofing Google Ads", href: "/services/paid-acquisition", copy: "Send each advert to the matching service and limit the area to jobs you can reach." },
    { name: "Call and form tracking", href: "/services/growth-infrastructure", copy: "Distinguish a click to call from a customer who books a survey." },
  ],
  faqs: [
    { question: "What should a roofing SEO agency check first?", answer: "Start with the services you actually want to sell, your coverage and the pages customers already use. We check your Business Profile, mobile contact options and whether Google can reach the right repair and installation pages." },
    { question: "Which roofing keywords should we target?", answer: "A flat roofing specialist and a firm restoring period roofs need different searches. We use your recent jobs and Search Console data to choose the service, roof type and location terms that match the work." },
    { question: "Can we appear in other towns without opening more offices?", answer: "You can explain where your crews travel and show genuine work completed in those towns. We use accurate service areas and avoid listing branches you do not operate. Map positions vary with the searcher’s location." },
    { question: "Do we need Google Ads as well as SEO?", answer: "That depends on capacity. If you have repair slots to fill, a local search campaign can run during the hours you answer calls. If you are booked up for repairs, we can focus the website on planned work instead." },
    { question: "Do we need a new roofing website?", answer: "Often the existing site can stay. We test it on a phone, try the survey form and check whether individual services can be found. If these issues can be resolved on the current site, we recommend those changes first." },
  ],
};

export const kitchensBathroomsIndustry: IndustryPageData = {
  slug: "kitchens-bathrooms",
  name: "Kitchen & Bathroom Companies",
  title: "Digital marketing",
  accent: "for kitchen & bathroom fitters.",
  summary: "We help UK kitchen and bathroom companies turn interest in finished rooms into survey requests. We build project pages, run local campaigns and organise follow-up from the first message to a quote.",
  projectSlugs: ["classic-kitchens-bathrooms-crm", "tim-paints-tiles", "stone-pro-worktops", "sma-marble"],
  challenges: [
    { title: "Kitchen installation", copy: "Someone who already has a supplier’s plan may only need fitting. Show whether you install customer-supplied units, offer design and supply, or do both." },
    { title: "Bathroom renovation", copy: "Moving a shower and replacing a suite in the same layout are different briefs. Show a comparable room and explain which parts of the renovation your team handles." },
    { title: "Showroom or home survey?", copy: "A customer choosing finishes may want to visit a showroom. Someone with drawings may be ready for a measure-up. Explain what happens at each appointment." },
  ],
  approach: [
    { title: "Local SEO for fitted kitchens and bathrooms", copy: "We review your Google Business Profile and give kitchen installation and bathroom renovation their own search routes. Each service can draw on nearby projects, room layouts and the practical details a homeowner checks before calling." },
    { title: "Show the decisions behind a room", copy: "For a small bathroom, describe how the layout changed and what fitted into the space. For a kitchen, show the plan, cabinetry and worktop together. We use photographs approved for publication." },
    { title: "Qualify Facebook and Instagram enquiries", copy: "We can run separate adverts for each room. A short form can ask for the postcode, work required and timing. Where a budget range is useful, we agree the options with you before launch." },
    { title: "Follow the enquiry through to a quote", copy: "We agree who calls back and where survey dates are recorded. The dashboard we built for Classic Kitchens & Bathrooms brings website and Meta enquiries together so the team can see the conversation and follow up." },
  ],
  trades: [
    { label: "Google Ads or Meta Ads?", href: "/insights/google-ads-vs-meta-ads-uk" },
    { label: "Review a landing page", href: "/insights/landing-page-before-more-ad-spend" },
    { label: "Stone and worktop companies", href: "/industries/stone-worktops" },
    { label: "Marketing for trades", href: "/industries/trades" },
  ],
  services: [
    { name: "Meta ads for fitters", href: "/services/meta-ads", copy: "Use completed rooms in adverts and ask questions that help the first call." },
    { name: "Kitchen and bathroom websites", href: "/services/web-conversion", copy: "Help visitors find similar rooms and request the right type of appointment." },
    { name: "Local SEO", href: "/services/local-seo-london", copy: "Connect local searches to the relevant service, showroom or service area." },
    { name: "Lead management", href: "/services/growth-infrastructure", copy: "Give enquiries an owner, a survey date and a next action." },
  ],
  faqs: [
    { question: "How can we attract kitchen fitting work if we only install?", answer: "Say which units or suppliers you work with, whether you need a finished plan and what the customer should have ready. An installation enquiry can then ask for drawings and a delivery date." },
    { question: "How should we market full bathroom renovations?", answer: "Show a completed room, explain what changed and list the work you actually take on. If you only accept complete refits, make this clear before asking someone to book a survey." },
    { question: "Should we use Google Ads or Meta Ads?", answer: "Search adverts suit people looking for an installer now. Facebook and Instagram can introduce a finished project to someone still comparing layouts. Compare the cost of attended surveys and quotes for each channel." },
    { question: "How can we measure the quality of kitchen design leads?", answer: "For each source, record how many people you contacted, how many were in your area and how many attended a survey or design appointment. Compare quotes and won jobs once those projects have had time to progress." },
    { question: "Do we need a new CRM?", answer: "If your current system shows the conversation, who owns the enquiry and when to follow up, keep it. We can review where forms and messages arrive before recommending any integration or custom dashboard." },
  ],
};

export const constructionIndustry: IndustryPageData = {
  slug: "construction",
  name: "Construction & Building Companies",
  title: "Construction SEO",
  accent: "for builders and contractors.",
  summary: "Want more extension enquiries and fewer calls about small repairs? We help construction companies in London and across the UK connect local searches to finished projects and requests for site visits.",
  projectSlugs: ["bunyan-london", "prestige-painters"],
  challenges: [
    { title: "Can you build what I have in mind?", copy: "A family planning a rear extension wants to see a similar house. Show the original layout, what changed and how the new room connects to the garden." },
    { title: "Do you cover my postcode?", copy: "A builder may travel further for a whole-house refurbishment than for a smaller job. Explain where you work and which projects you take on in each area." },
    { title: "What do you need to quote?", copy: "Some owners have drawings. Others are still deciding what to build. Tell each one what to send and whether the next step is a call or a visit." },
  ],
  approach: [
    { title: "Map searches to building services", copy: "We compare the searches in Google Search Console with the projects you want. If an extensions page mainly attracts materials enquiries, we review the wording, photographs and links that lead people there." },
    { title: "Turn a finished job into a project page", copy: "We use your approved photographs to explain the brief, location, work and result. A link from the relevant building service lets the homeowner see a comparable project before requesting an estimate." },
    { title: "Check local search coverage", copy: "We check your Google Business Profile, service areas and contact details against the website. Where you have completed work, we can show local examples and give customers a way to leave a review." },
    { title: "Qualify site visits", copy: "We agree which details matter before you travel. For an extension, that might mean the postcode, type of property, drawing status and likely start date. We can then compare enquiries with visits and quotes." },
  ],
  trades: [
    { label: "How a roofing site was migrated", href: "/work/mb-legacy-roofing" },
    { label: "Roofing SEO", href: "/industries/roofing" },
    { label: "Kitchen and bathroom marketing", href: "/industries/kitchens-bathrooms" },
    { label: "Marketing for trades", href: "/industries/trades" },
  ],
  services: [
    { name: "Construction SEO", href: "/services/seo", copy: "Check your existing visibility and prioritise the services that fit your order book." },
    { name: "Web design for builders", href: "/services/web-conversion", copy: "Show completed jobs and put a quote request beside the work." },
    { name: "Google Ads for builders", href: "/services/paid-acquisition", copy: "Set distinct budgets for extensions, refurbishments or other jobs you choose." },
    { name: "Enquiry tracking", href: "/services/growth-infrastructure", copy: "Connect enquiries to site visits, estimates and accepted work." },
  ],
  faqs: [
    { question: "What does a construction SEO review cover?", answer: "We compare the searches you appear for with your services, inspect the pages Google can access and check the route to a quote on a phone. We then identify which existing pages to improve, where a project example is missing and what to measure." },
    { question: "Can you help us attract larger building projects?", answer: "We can make the scale of work clearer. For instance, a full refurbishment page can show the trades involved and ask whether the property will be occupied. Tell us if you have a minimum project size so we can explain it accurately." },
    { question: "Do we need separate pages for every town?", answer: "Start with the areas you regularly serve. A dedicated page makes sense when you have something specific to show, such as a completed local project or a difference in the work you offer there." },
    { question: "Should we keep using building directories?", answer: "Compare the enquiries from directories with those from your website. Track what each source costs, how many jobs you can quote for and how many you win before you change your spend." },
    { question: "How soon can we judge the work?", answer: "We record the starting position before editing. After Google revisits the pages, we check which searches and landing pages change. For builders with long sales cycles, it helps to review site visits first and accepted estimates later." },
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
    { name: "Google Ads & PPC", href: "/services/paid-acquisition", copy: "Google Ads for restoration jobs, with tight negatives and matching pages." },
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
