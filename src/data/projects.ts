import { portfolioAdditions } from "./portfolio-additions";

export type ProjectGalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

/** Publish only when source, timeframe and client approval are documented. */
export type VerifiedProjectResult = {
  label: string;
  value: string;
  source: string;
  period: string;
  evidenceReference: string;
  approvalStatus: "approved";
  context?: string;
};

/** Long-form project write-up. Describe the work delivered; never add unapproved results. */
export type ProjectStory = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  headline: string;
  image: string;
  imageAlt: string;
  sector: string;
  location: string;
  challenge: string;
  strategy: string[];
  deliverables: string[];
  evidence: string;
  website?: string;
  metrics?: ProjectMetric[];
  verifiedResults?: VerifiedProjectResult[];
  technology?: string[];
  story?: ProjectStory;
  gallery: ProjectGalleryImage[];
};

export const projects: Project[] = [
  {
    slug: "classic-kitchens-bathrooms-crm",
    name: "Classic Kitchens & Bathrooms",
    type: "Custom CRM · Meta Lead Ads · WhatsApp · Automation",
    headline: "A custom CRM that brings Meta lead ads, WhatsApp, calls, SMS, email and automation into one dashboard, with no CRM subscription.",
    image: "/images/projects/classic-kitchens-bathrooms/classic-crm-dashboard.webp",
    imageAlt: "Custom CRM dashboard for Classic Kitchens and Bathrooms with the WhatsApp inbox shown on a mobile screen",
    sector: "Kitchens & bathrooms",
    location: "London, United Kingdom",
    website: "https://classickb.co.uk/",
    challenge: "Leads arrived from the website and Meta lead ads, but follow-up was spread across a phone, WhatsApp, email and separate documents. The business needed one secure place to capture, contact and convert every lead, without paying for a generic CRM.",
    strategy: [
      "Capture website and Meta Lead Ads enquiries automatically, with campaign data and duplicate protection",
      "Model the pipeline on the real sales journey: cold, warm, quotation, invoice, installation, closed",
      "Put WhatsApp, phone calls, SMS and email on every customer profile, sent from the business",
      "Automate first replies, owner alerts, missed-call text-backs and follow-ups, with quiet hours",
      "Keep the system private, encrypted, backed up and fast, on the company's own website",
    ],
    deliverables: [
      "Private CRM dashboard with staff roles",
      "Meta Lead Ads integration and past-lead import",
      "WhatsApp Business Cloud API inbox and templates",
      "Browser calling, call routing and call log (Twilio)",
      "SMS fallback, owner alerts and follow-up automations",
      "Quotations, invoices and a branded email inbox",
    ],
    evidence: "Screenshots are taken from the live dashboard with customer names, phone numbers, emails and postcodes replaced by fictional examples. The WhatsApp, call log, automation and email views use fictional demonstration data. Features are documented as delivered; no sales, conversion or response-time results are claimed.",
    metrics: [
      { value: "4", label: "Contact channels on every profile" },
      { value: "7", label: "Pipeline stages, cold to closed" },
      { value: "5", label: "Automated follow-up rules" },
      { value: "£0", label: "CRM licence or per-user fees" },
    ],
    technology: ["Next.js 15 + React 19", "Cloudflare Workers + D1", "WhatsApp Business Cloud API", "Meta Lead Ads webhooks", "Twilio Voice & SMS", "Clerk authentication"],
    gallery: [
      { src: "/images/projects/classic-kitchens-bathrooms/classic-crm-command.webp", alt: "Command menu in the custom CRM searching customers, enquiries and actions", width: 1800, height: 1200 },
      { src: "/images/projects/classic-kitchens-bathrooms/classic-crm-meta-leads.webp", alt: "Meta Leads manager listing Facebook and Instagram lead ad enquiries with campaigns", width: 1800, height: 1200 },
      { src: "/images/projects/classic-kitchens-bathrooms/classic-crm-pipeline-dark.webp", alt: "Sales pipeline in the CRM's dark mode", width: 1800, height: 1200 },
    ],
  },
  {
    slug: "bunyan-london",
    name: "Bunyan London",
    type: "Construction Web Design · Local SEO · Conversion",
    headline: "A London builder’s website that puts the work, the area covered and the quote request together.",
    image: "/images/projects/bunyan-london/bunyan-london-construction-website-mockup.webp",
    imageAlt: "Bunyan London construction website design case study desktop and mobile mockup created in Higgsfield",
    sector: "Construction & home renovation",
    location: "London, United Kingdom",
    website: "https://bunyanlondon.co.uk/",
    challenge: "London homeowners comparing building and renovation contractors need to understand the scope of services, feel confident in the business and request an estimate without unnecessary friction. The website needed to communicate end-to-end delivery while staying useful on mobile.",
    strategy: [
      "Build a clear position around London building, renovation and first-fix-to-finish services",
      "Prioritise local service relevance and descriptive headings for both search engines and real customers",
      "Place the quote enquiry journey prominently beside the homepage value proposition",
      "Design calls, proof points and quote actions for desktop and mobile visitors",
      "Structure navigation around renovations, kitchens, bathrooms, roofing and structural work"
    ],
    deliverables: [
      "Responsive construction website design",
      "Desktop and mobile conversion experience",
      "Quote request form and prominent call actions",
      "Construction service information architecture",
      "On-page SEO structure and local-search messaging"
    ],
    evidence: "The supplied desktop and mobile screenshots show a headline focused on London building services, an itemised-quote proposition, a prominent enquiry form, click-to-call actions and a mobile sticky contact bar. Visual presentation is documented; ranking, traffic and lead outcomes have not been independently verified.",
    gallery: [
      { src: "/images/projects/bunyan-london/bunyan-london-construction-website-mockup.webp", alt: "Bunyan London responsive construction web design desktop and mobile website mockup", width: 1536, height: 864 },
      { src: "/images/projects/bunyan-london/bunyan-london-responsive-mobile-website.webp", alt: "Bunyan London London builder website mobile responsive quote journey mockup", width: 1024, height: 1280 }
    ]
  },
  {
    slug: "sma-marble",
    name: "SMA Marble",
    type: "Web Design · Local SEO · Conversion",
    headline: "Creating a premium, quote-led digital experience for a London stone worktop specialist.",
    image: "/images/projects/sma-marble/sma-marble-london-case-study.webp",
    imageAlt: "SMA Marble luxury stone worktops website design in London",
    sector: "Stone & worktops",
    location: "London",
    challenge: "SMA Marble needed to present a wide range of premium surfaces without overwhelming visitors, while turning high-intent searches into clear quote enquiries across desktop and mobile.",
    strategy: ["Lead with material quality and London service coverage", "Organise quartz, marble, granite and porcelain around buyer intent", "Connect project proof to a short quote journey", "Build trust through workmanship, reviews and service-area signals"],
    deliverables: ["Website strategy", "Responsive UX and visual design", "Worktop service architecture", "Local SEO foundations", "Quote conversion journey"],
    story: {
      "eyebrow": "Stone & worktop website · Project insight",
      "title": "Turning supplier slab catalogues into a browsable gallery that feeds the quote form",
      "intro": "SMA Marble supplies and installs quartz, granite, marble, Dekton and porcelain worktops across London. Its customers want to see the actual slab before asking for a price, but the slabs come from many suppliers, published as websites and PDF catalogues in very different formats. The project was to bring those slabs into one gallery on the SMA Marble WordPress site and connect the customer's choice directly to a quote.",
      "sections": [
        {
          "heading": "Supplier scrapers and PDF extraction",
          "body": "We wrote Python scrapers for more than eight suppliers, including Artemistone, Cosentino (Dekton and Silestone), Granite Slabs UK and Quartz City. Where a supplier only published PDF catalogues, the scripts read the pages using text anchors, OCR and line detection to identify each slab, its name and its image. Every source produces the same import sheet, with duplicate detection, cleaned names and consistent SKUs."
        },
        {
          "heading": "A custom slab importer",
          "body": "The standard WordPress import plugin was blocked by the hosting provider's security scanner, so we built a dedicated Slab Importer plugin. It loads the cleaned sheets into a structured slab catalogue organised by material type, which keeps the gallery fast to filter and simple to update when a supplier adds new colours."
        },
        {
          "heading": "From chosen slab to quote request",
          "body": "A Slab Gallery and Quote Connector passes the colour, SKU and image the customer selected into hidden fields of the quote form. The enquiry arrives already telling the team which slab the customer wants, so the first reply can be a price instead of a question."
        },
        {
          "heading": "The rest of the website",
          "body": "Around the gallery we built the service pages, About and Contact pages, header and footer, and the privacy and terms pages. Traffic and enquiry results will be published only once they are measured and approved by the client."
        }
      ]
    },
    evidence: "The live experience brings worktop discovery, completed-project proof and quote capture into one focused customer journey.",
    website: "https://smamarble.co.uk/",
    gallery: [
      { src: "/images/projects/sma-marble/sma-marble-worktop-services.webp", alt: "SMA Marble premium quartz, marble, granite and porcelain worktop range", width: 1800, height: 1125 },
      { src: "/images/projects/sma-marble/sma-marble-project-gallery.webp", alt: "SMA Marble craftsmanship, trust signals and completed London projects", width: 1800, height: 1125 },
    ],
  },
  {
    slug: "stone-pro-worktops",
    name: "Stone Pro Worktops",
    type: "Web · SEO · Conversion",
    headline: "A kitchen worktop catalogue that lets homeowners compare colours and request a fitted price.",
    image: "/images/projects/stone-pro/stone-pro-worktops-london-case-study.webp",
    imageAlt: "Stone Pro Worktops website and lead generation case study in London",
    sector: "Stone & surfaces",
    location: "London / UK",
    challenge: "A large catalogue of materials and colours needed to become easy to browse, search-friendly and useful as a lead-generation journey rather than a static gallery.",
    strategy: ["Build a scalable material and colour information architecture", "Create dedicated commercial landing pages around high-intent services", "Connect visual browsing to quote and sample actions", "Design technical SEO into templates from the start"],
    deliverables: ["UX architecture", "Responsive interface system", "SEO page framework", "Colour/product templates", "Lead tracking plan"],
    story: {
      "eyebrow": "Stone & worktop website · Project insight",
      "title": "A worktop colour library customers can actually browse, built to lead to a quote",
      "intro": "Stone Pro Worktops templates, fabricates and fits quartz, granite, marble and porcelain worktops from its workshop in Hayes, west London. Customers choose a worktop by colour first, but the colours they want to see are spread across many supplier catalogues, each with its own names, formats and image quality. The website needed to turn that into one clear library that leads to a quote, without creating hundreds of thin pages for Google.",
      "sections": [
        {
          "heading": "Ten supplier catalogues in one colour library",
          "body": "We built a data pipeline that collects colour names and slab images from ten UK stone suppliers, merges name variants, and holds back duplicates, placeholder photos and undersized images as drafts instead of publishing them. Around 1,450 colours are live, filterable by material: quartz, granite, marble, porcelain and quartzite. Images are served from Cloudflare R2 rather than the code repository, so adding a new supplier is a data task, not a development project."
        },
        {
          "heading": "A search structure without thin pages",
          "body": "Every colour has its own page so a customer can share or save it, but only colours with real search demand are indexed. The rest stay visible on the site and out of Google until they have kitchen visualisations that make them genuinely useful. Search effort goes into the commercial pages: quartz, kitchen, granite, marble, Dekton, porcelain and bathroom worktops, the Hayes area page and a projects section with real installations. Old URLs that still had Google history were redirected only where a live equivalent exists."
        },
        {
          "heading": "Built around the enquiry",
          "body": "The pages answer the questions that stop people enquiring: the starting price for supplied-and-fitted quartz, the fitting time after templating, and the materials on offer. One phone number handles both calls and WhatsApp, and every colour and service page leads to the same quote journey, so the sales team receives enquiries in one place."
        },
        {
          "heading": "Fast, maintainable and checked",
          "body": "The site runs on vinext, a Next.js-compatible framework, on Cloudflare Workers and deploys automatically from GitHub. A crawl of around 435 pages in December 2026 found no broken pages, redirect chains, missing canonicals or duplicate titles. Organic traffic and enquiry results will be published only once they are measured over a comparable period and approved by the client."
        }
      ]
    },
    evidence: "Performance figures will be published only after verified live measurement is available.",
    gallery: [
      { src: "/images/projects/stone-pro/stone-pro-worktops-website-desktop.webp", alt: "Stone Pro Worktops homepage with a fitted kitchen, quote button and colour catalogue link", width: 1440, height: 900 },
      { src: "/images/projects/stone-pro/stone-pro-worktops-mobile-experience.webp", alt: "Stone Pro Worktops mobile homepage with a free quote button", width: 390, height: 844 },
      { src: "/images/projects/stone-pro/stone-pro-worktops-colour-gallery.webp", alt: "Stone Pro Worktops colour catalogue with search and filters for material, colour, pattern and supplier", width: 1440, height: 900 },
    ],
  },
  {
    slug: "mb-legacy-roofing",
    name: "MB Legacy Roofing",
    type: "Web Design · Local SEO · Conversion",
    headline: "Rebuilding a legacy WordPress presence as a fast, structured London roofing platform.",
    image: "/images/projects/roofing/mb-legacy-roofing-london-case-study.webp",
    imageAlt: "MB Legacy Roofing London SEO and lead generation case study",
    sector: "Roofing / home services",
    location: "London",
    challenge: "The existing site needed to move beyond a slow, fragmented WordPress experience without losing useful roofing content or established URLs. The new platform had to make urgent and planned enquiries clear on every screen while creating a scalable foundation for service and London-area search demand.",
    strategy: ["Rebuild the customer journey around repair, replacement and emergency intent", "Structure service and location content as crawlable routes with unique metadata", "Preserve useful legacy URLs through permanent redirects", "Connect responsive quote journeys to a protected enquiry backend"],
    deliverables: ["Next.js 16 website build", "Responsive conversion UX", "47-route SEO architecture", "Cloudflare Worker and D1 enquiries", "Legacy URL migration"],
    evidence: "Google PageSpeed Insights lab snapshot captured 13 September 2026: 99 desktop performance, 90 mobile performance, 97 accessibility, 96 best practices and 100 SEO. Lab scores can vary by run and do not represent lead, revenue or ranking guarantees.",
    website: "https://mblegacyroofing.co.uk/",
    metrics: [
      { value: "99", label: "Desktop performance" },
      { value: "90", label: "Mobile performance" },
      { value: "100", label: "SEO" },
      { value: "47", label: "SEO routes" },
    ],
    technology: ["Next.js 16", "React 19", "Tailwind CSS 4", "Cloudflare Workers + D1"],
    gallery: [
      { src: "/images/projects/roofing/mb-legacy-roofing-responsive-website.webp", alt: "MB Legacy Roofing responsive website on desktop and mobile with roofing services, call and quote actions", width: 1800, height: 1200 },
    ],
  },
  {
    slug: "exp-auto-parts",
    name: "EXP Auto Parts",
    type: "Ecommerce · Automation",
    headline: "A UK parts shop where a driver can start with their vehicle and check an exact part before buying.",
    image: "/images/projects/exp-auto-parts/exp-auto-parts-uk-case-study.webp",
    imageAlt: "EXP Auto Parts UK ecommerce and automation case study",
    sector: "Automotive ecommerce",
    location: "United Kingdom",
    challenge: "A complex parts catalogue required cleaner category logic, stronger searchability and operational automation so product management could scale without increasing manual workload at the same rate.",
    strategy: ["Give a returning buyer a direct route through the part search", "Let a driver who only knows their vehicle narrow the range by make and model", "Use consistent categories when new parts are imported", "Keep the compatibility check beside the buying decision"],
    deliverables: ["Catalogue architecture", "Import workflow", "Category optimisation", "Automation planning", "Tracking structure"],
    evidence: "The two original screens show the vehicle selector and a Mercedes air strut listing with the price, part code and compatibility check. Sales data is private.",
    website: "https://expautopart.co.uk/",
    gallery: [
      { src: "/images/projects/exp-auto-parts/exp-auto-parts-ecommerce-desktop.webp", alt: "EXP Auto Parts homepage with vehicle search and spare parts imagery", width: 1800, height: 1200 },
      { src: "/images/projects/exp-auto-parts/exp-auto-parts-product-catalogue.webp", alt: "EXP Auto Parts Mercedes air strut product page with SKU and vehicle compatibility details", width: 1800, height: 1200 },
    ],
  },
  ...portfolioAdditions,
];

export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }
