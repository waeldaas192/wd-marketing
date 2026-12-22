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
  title: "Digital marketing",
  accent: "for stone and worktop companies.",
  summary: "We build worktop websites, run local SEO and manage ads for UK fabricators and installers. A customer who finds a quartz colour on their phone should be able to ask for a fitted price without searching for it again.",
  projectSlugs: ["stone-pro-worktops", "sma-marble"],
  challenges: [
    { title: "“I saved this colour.”", copy: "Carry the supplier, colour name and product code into the enquiry. Two suppliers can use almost identical names for very different slabs." },
    { title: "“Can you price my plan?”", copy: "Let buyers share a drawing or rough measurements, including an island, cut-outs and upstands. Explain when you can give an estimate and when you need a template." },
    { title: "“Can I see it first?”", copy: "Show a completed kitchen in that finish. Offer a sample or a showroom visit where available, and explain how your team checks stock." },
  ],
  services: [
    { name: "Worktop website design", href: "/services/web-conversion", copy: "Connect material pages, fitted examples and a short quote form." },
    { name: "SEO for worktop companies", href: "/services/seo", copy: "Match searches for materials and fitting to the pages that answer them." },
    { name: "Google Ads", href: "/services/paid-acquisition", copy: "Target supply and fitting enquiries within your installation area." },
    { name: "Enquiry tracking", href: "/services/growth-infrastructure", copy: "Trace a quote request through to a booked template visit where records allow." },
  ],
  approach: [
    { title: "Organise supplier ranges", copy: "We check supplier files for duplicate codes, inconsistent colour names and missing images. At SMA Marble we built a WordPress importer so the team could add new ranges to a single gallery." },
    { title: "Choose which pages to promote", copy: "A search for a local quartz installer calls for fitting details and examples. A search for a specific slab calls for the colour, finish and availability. We review both before deciding which catalogue pages to put forward for indexing." },
    { title: "Advertise a finished installation", copy: "We can pair a photograph from a recent fit with a short Facebook or Instagram form. A postcode and an indication of whether the kitchen plan is ready give the sales team a useful first question." },
    { title: "Follow the quote to templating", copy: "We agree how to record a sample request, a quote and a booked template visit. Comparing those stages by source helps you see which campaigns bring customers who are ready to measure up." },
  ],
  campaigns: [
    { label: "London quartz worktops", kind: "Meta lead generation", metrics: [{ value: "344", label: "Meta form leads" }, { value: "£6.06", label: "Cost per form lead" }, { value: "£2,082.96", label: "Recorded spend" }], copy: "For a local installer, the first check is how many of these contacts live within the fitting area and have a project planned." },
    { label: "Prime Stone Worktops", kind: "Meta form leads", metrics: [{ value: "161", label: "Meta form leads" }, { value: "£8.37", label: "Cost per form lead" }, { value: "£1,348.14", label: "Recorded spend" }], copy: "For this comparison, the missing figures are quotes and booked visits. The cost per form alone cannot tell us which campaign produced more work." },
  ],
  campaignNote: "Meta reported these form submissions for two past campaigns. Sales and booked visits are unverified. Results will vary by offer, area and audience.",
  trades: [
    { label: "SEO for quote requests", href: "/insights/seo-that-generates-leads#worktop-example" },
    { label: "Google Ads or Meta Ads?", href: "/insights/google-ads-vs-meta-ads-uk" },
    { label: "Following up a plan", href: "/insights/growth-stack-for-local-services#worktop-follow-up" },
    { label: "Kitchen and bathroom fitters", href: "/industries/kitchens-bathrooms" },
  ],
  faqs: [
    { question: "How can we get more worktop enquiries with measurements?", answer: "Give buyers a choice between sending a plan and entering rough dimensions. Show a short example of the measurements your estimator can use, and let people who are still choosing a colour ask for a sample separately." },
    { question: "Can you use our suppliers’ slab catalogues?", answer: "We start with one authorised supplier file and the images you have permission to publish. We check product codes, finishes and colour names, then agree who handles discontinued lines and corrections." },
    { question: "Should every quartz colour appear in Google?", answer: "Customers may want to save a colour even when the supplier provides very little detail. We keep it easy to find in the catalogue and prioritise search pages with useful information such as installed examples, finish options and a clear way to check availability." },
    { question: "Do we need to publish fixed worktop prices?", answer: "No. You can explain how thickness, edge detail, cut-outs and access affect a fitted estimate. If a colour is available to order, tell the buyer when your team will confirm supply and price." },
    { question: "How should we judge a Meta campaign?", answer: "Start with the number of people you reached who were in your fitting area. Then count plans received, quotes sent and template visits booked. A campaign with a low form cost can still take up a lot of estimating time." },
  ],
};

export const tradesIndustry: IndustryPageData = {
  slug: "trades",
  name: "Tradespeople & Contractors",
  title: "Marketing for tradesmen",
  accent: "in London and across the UK.",
  summary: "We help tradespeople fill their diary with the jobs they want. We review where enquiries come from, build websites around completed work and run local SEO and ads for the areas you cover.",
  projectSlugs: ["prestige-painters", "bunyan-london", "mb-legacy-roofing", "classic-kitchens-bathrooms-crm"],
  challenges: [
    { title: "“We don’t cover that area.”", copy: "A team might travel for a whole house but stay close to home for a single room. Show the difference where people request a quote." },
    { title: "“We only do full refits.”", copy: "Show what a typical job includes. A photograph of a finished bathroom can attract requests for a replacement tap if the scope is unclear." },
    { title: "“I was on site when they called.”", copy: "Give customers a way to leave a postcode, job description and a good time to call. Agree who will check those requests while the team is out." },
  ],
  approach: [
    { title: "Local SEO for tradesmen", copy: "We look at the work you want to win, the places you can reach and the searches already bringing people to your site. We check your Google Business Profile and link local projects to the services they illustrate." },
    { title: "Web design for trades", copy: "For Prestige Painters we connected interior and exterior decorating services with a gallery and direct contact options. A homeowner can see the kind of finish you deliver before asking you to visit." },
    { title: "Choose where to advertise", copy: "If someone needs a roofer today, a search ad can take them straight to a phone number during working hours. For a kitchen refit, a finished room on Facebook or Instagram can start a longer conversation." },
    { title: "Compare jobs across channels", copy: "We agree how to record which leads became visits, estimates and paid work. Compare your own website, adverts and directories over the same period, including the time you spent on visits that went nowhere." },
  ],
  trades: [
    { label: "Roofing", href: "/industries/roofing" },
    { label: "Building and construction", href: "/industries/construction" },
    { label: "Kitchens and bathrooms", href: "/industries/kitchens-bathrooms" },
    { label: "Painting and decorating", href: "/work/prestige-painters" },
    { label: "Floor and stone restoration", href: "/industries/flooring-stone-restoration" },
    { label: "Stone and worktops", href: "/industries/stone-worktops" },
    { label: "Following up enquiries", href: "/insights/growth-stack-for-local-services#follow-up" },
    { label: "Website and ad fees", href: "/pricing" },
  ],
  services: [
    { name: "Trade websites", href: "/services/web-conversion", copy: "Put recent work and a call or quote option together on a phone." },
    { name: "Local SEO", href: "/services/local-seo-london", copy: "Show which jobs you take on in the places your team serves." },
    { name: "Google Ads for trades", href: "/services/paid-acquisition", copy: "Choose jobs, locations and times when someone can answer calls." },
    { name: "Facebook and Instagram ads", href: "/services/meta-ads", copy: "Use a finished project to start enquiries about similar work." },
  ],
  faqs: [
    { question: "How do I choose a marketing agency for my trade?", answer: "Ask the agency to show how a customer finds a job like yours, checks the area and gets a quote on a phone. Ask what you will receive each month and how the agency will tell which enquiries became paid work." },
    { question: "Can you improve my existing trade website?", answer: "Yes. We try a quote request, check the pages people find in search and look for missing examples of your work. If a few changes can solve the problem, we can work with the site you have." },
    { question: "Do I still need Checkatrade or MyBuilder?", answer: "Compare membership and lead fees with the jobs you win through each directory. Keep a record of the same figures for your website and adverts. If one source brings profitable work during quiet weeks, include that in the decision." },
    { question: "Do you work with tradespeople outside London?", answer: "Yes. We work with UK businesses and base local campaigns on the jobs you accept, how far you travel and the evidence you can show from those areas." },
    { question: "What does marketing for a tradesperson cost?", answer: "Our five-page website starts at £350. Website Care is £40 a month, excluding hosting. Google Ads management is £400 a month and Meta Ads management starts at £350 a month. You pay the advertising platforms separately for media spend. We confirm the scope in writing." },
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
    { question: "How can I tell whether roofing SEO brings the right calls?", answer: "Split repair calls from reroofing enquiries. For repairs, check how many calls you answered in time and which postcodes you could reach. For replacements, count surveys attended and written estimates. A busy week after a storm can hide a drop in planned work if you combine the two." },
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
    { question: "Should a kitchen showroom and a fitting team use the same enquiry form?", answer: "They can share a form if the first question changes what comes next. Someone with a supplier’s plan can tell the fitter about delivery dates and installation. A household still choosing a layout needs a design appointment. Record which appointments were attended so you can see which projects each campaign attracted." },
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
    { question: "How does SEO change for a specialist subcontractor?", answer: "Take a cladding installer tendering for commercial work. A contractor shortlisting firms needs to see the systems installed, the building type and who supplied the materials. We would use an approved project to show that scope and explain where to send a drawing or tender pack. A firm that only installs should say so before a buyer asks for supply prices." },
    { question: "Can you help us attract larger building projects?", answer: "We can make the scale of work clearer. For instance, a full refurbishment page can show the trades involved and ask whether the property will be occupied. Tell us if you have a minimum project size so we can explain it accurately." },
    { question: "Do we need separate pages for every town?", answer: "Start with the areas you regularly serve. A dedicated page makes sense when you have something specific to show, such as a completed local project or a difference in the work you offer there." },
    { question: "Should we keep using building directories?", answer: "Compare the enquiries from directories with those from your website. Track what each source costs, how many jobs you can quote for and how many you win before you change your spend." },
    { question: "How soon can we judge the work?", answer: "We record the starting position before editing. After Google revisits the pages, we check which searches and landing pages change. For builders with long sales cycles, it helps to review site visits first and accepted estimates later." },
  ],
};

export const floorStoneRestorationIndustry: IndustryPageData = {
  slug: "flooring-stone-restoration",
  name: "Floor & Stone Restoration Companies",
  title: "SEO and Google Ads",
  accent: "for floor and stone restoration companies.",
  summary: "We help UK restoration contractors turn searches for specialist work into survey requests. See how we built three London websites around the surface, the damage and the information a surveyor needs.",
  projectSlugs: ["floor-care-london", "london-marble-stone", "marble-stone-polishing"],
  challenges: [
    { title: "An uncertain surface", copy: "A customer may know only that the floor has gone dull. Let them describe the problem or share a photo without choosing a treatment first." },
    { title: "A commercial site", copy: "A facilities manager may need work outside opening hours. Ask about floor area, access and timing so your team can decide whether a visit makes sense." },
    { title: "An unsuitable request", copy: "If your team restores floors and someone wants to buy polish, both lose time. Explain the work you take on in the advert and on the page it opens." },
  ],
  approach: [
    { title: "Plan local SEO around the service", copy: "We compare the jobs you want with the searches reaching your site. For Marble & Stone Polishing, separate repair and polishing pages sit alongside examples such as a levelled floor in Mayfair." },
    { title: "Make the survey easy to request", copy: "On FloorCare London, visitors can choose the surface and property type. We connect that choice to a request for an assessment, with phone and WhatsApp options for anyone who needs to discuss the job." },
    { title: "Match paid searches to the work", copy: "We review search terms with your team. If you offer terrazzo restoration, we can direct that traffic to a relevant project and exclude searches for machine hire or supplies when you sell neither." },
    { title: "Check which enquiries became surveys", copy: "On the Marble & Stone Polishing website we record a form conversion after delivery is confirmed. We count phone and WhatsApp taps separately. To measure bookings, we compare enquiries with your survey diary." },
  ],
  trades: [
    { label: "Test a restoration advert", href: "/insights/landing-page-before-more-ad-spend#restoration-example" },
    { label: "Qualify an SEO lead", href: "/insights/seo-that-generates-leads#commercial-intent" },
    { label: "Plan a website migration", href: "/services/technical-seo-london" },
    { label: "Marketing for other trades", href: "/industries/trades" },
  ],
  services: [
    { name: "Restoration websites", href: "/services/web-conversion", copy: "Show relevant projects and let customers describe the condition of their floor." },
    { name: "Local SEO", href: "/services/local-seo-london", copy: "Check service pages, local project evidence and your Google Business Profile." },
    { name: "Google Ads", href: "/services/paid-acquisition", copy: "Review search terms, service areas and the pages customers see after a click." },
    { name: "Survey tracking", href: "/services/growth-infrastructure", copy: "Keep confirmed enquiries, phone taps and booked visits separate." },
  ],
  faqs: [
    { question: "What does SEO for a stone restoration company involve?", answer: "We review the services you offer, your Business Profile and the pages Google can find. We then identify where a service needs a better example, where two pages answer the same question and which changes to make first." },
    { question: "Can you help us attract commercial floor restoration work?", answer: "Yes. Show a job of comparable scale, how access was arranged and whether the premises stayed in use. We can use that example on the relevant service page and give facilities managers a clear way to request a site visit." },
    { question: "How do you reduce requests for cleaning products?", answer: "We review the actual terms that triggered the adverts and ask which calls were unsuitable. If you offer cleaning as a service, we can exclude specific product searches while keeping relevant cleaning enquiries." },
    { question: "Will a website rebuild affect our rankings?", answer: "Rankings can change during a move. For London Marble Stone we mapped all 167 existing URLs and kept the original addresses or redirected them in one step. We check the new pages before launch and monitor search visibility afterwards." },
    { question: "Does a WhatsApp click count as a lead?", answer: "It tells you someone tapped a link. Check whether a message arrived and whether the sender has a job you can quote for. If the same person also submits a form about that floor, keep one job record." },
  ],
};
