import type { Project } from "./projects";

type CapturedProject = Omit<Project, "image" | "imageAlt" | "gallery"> & {
  imageAlt: string;
  detailAlt: string;
};

// Real public-page captures. Delivery descriptions deliberately exclude
// ranking, revenue and conversion claims that have not been verified.
const capturedProjects: CapturedProject[] = [
  {
    slug: "marble-stone-polishing",
    name: "Marble & Stone Polishing London",
    type: "Web Design · Service Pages",
    headline: "Making specialist stone restoration easy to understand and enquire about.",
    sector: "Stone restoration", location: "London",
    website: "https://marbleandstonepolishing.co.uk/",
    challenge: "Present a broad range of marble, stone and floor-restoration services through a clear, locally relevant customer journey.",
    strategy: ["Introduce specialist services with real surface imagery", "Separate restoration and installation needs", "Keep assessment and telephone options easy to find"],
    deliverables: ["Service-led website", "Restoration and installation content", "Assessment enquiry journey"],
    story: {
      "eyebrow": "Stone restoration website · Project insight",
      "title": "Moving a marble restoration site off WordPress without losing a page, and fixing how enquiries are counted",
      "intro": "Marble & Stone Polishing restores marble, travertine, limestone and terrazzo for homes and commercial buildings in London. The company advertises on Google, so the website has two jobs: rank for restoration searches, and turn paid clicks into enquiries that are counted correctly. The old WordPress and Elementor site was slow to change and its contact form depended on plugins.",
      "sections": [
        {
          "heading": "A clean migration",
          "body": "We moved the full public site, including 171 image files, into a private repository and now serve it as a static build on Cloudflare Workers. During the move we removed broken legacy assets and suspicious third-party preconnect domains left by old plugins, kept every canonical URL, and blocked the staging address from search engines. The production sitemap lists 43 pages."
        },
        {
          "heading": "Service, area and project pages",
          "body": "The build generates dedicated pages for marble polishing, cleaning, sealing, crack and chip repair, stone polishing, commercial restoration and three terrazzo services, plus area pages for Ilford, Romford, Hornchurch and Loughton. Real project write-ups, such as a Carrara fireplace in Kentish Town and a levelled stone floor in Mayfair, give each service visible proof."
        },
        {
          "heading": "An enquiry form that never claims false success",
          "body": "A native form replaces the plugin. It checks each submission with Cloudflare Turnstile, emails the business and the customer with a reference number, and flags marketing pitches as possible spam without discarding them. If delivery fails, the visitor is told plainly and shown the phone number, instead of seeing a fake thank-you message."
        },
        {
          "heading": "Conversions counted once, after delivery",
          "body": "The Google Ads conversion fires only after the server confirms delivery, carries the reference as a transaction ID to prevent double counting, and sends contact details only as SHA-256 hashes for enhanced conversions. Phone, WhatsApp and email taps on every page are tracked as separate actions, and the ad landing pages match the campaign's ad groups. 53 automated tests and real-browser checks on desktop and mobile run before each release. Lead and revenue figures will be published only once approved by the client."
        }
      ]
    },
    evidence: "The public website connects service information and project examples with direct assessment and contact options.",
    imageAlt: "Marble and Stone Polishing London homepage with a marble bathroom and assessment links",
    detailAlt: "Marble and Stone Polishing London restoration project examples",
  },
  {
    slug: "amici-executive-assistants",
    name: "Amici Executive Assistants",
    type: "Web Design · Digital Services",
    headline: "A clear front door to flexible executive and business support.",
    sector: "Business support", location: "United Kingdom",
    website: "https://amiciea.com/",
    challenge: "Explain a flexible business-support offering while giving new enquiries and existing customers distinct routes through the website.",
    strategy: ["Lead with the support available to busy business owners", "Organise the service offering into clear choices", "Distinguish service discovery from customer sign-in"],
    deliverables: ["Service website", "Business-support presentation", "Customer workspace entry points"],
    evidence: "The public experience brings service discovery, an introduction to the workspace and customer access together. Screenshots do not expose a signed-in account.",
    imageAlt: "Amici Executive Assistants homepage with business support messaging and a signed-out workspace panel",
    detailAlt: "Amici Executive Assistants public service and business support section",
  },
  {
    slug: "km-capital-roofing",
    name: "K&A Capital Roofing",
    type: "Web Design · Enquiry Journey",
    headline: "A London roofing website that helps homeowners find the right service and book a free roof survey.",
    sector: "Roofing / home services", location: "London",
    website: "https://www.kandacapitalroofing.co.uk/",
    challenge: "Help homeowners with both urgent roof problems and planned work find a relevant service, confirm coverage and take the next step.",
    strategy: ["Put the phone and free survey options within easy reach", "Give repairs, replacements and specialist roofing services dedicated pages", "Support the quote journey with a project gallery and clear London coverage"],
    deliverables: ["Responsive roofing website", "Dedicated roofing service pages", "Project gallery and survey enquiry form"],
    story: {
      eyebrow: "Roofing website · Project insight",
      title: "From finding a roofing service to requesting a survey",
      intro: "K&A Capital Roofing serves South-West, North-West and Central London. Its website brings roof repairs, new roofs and specialist services into one place, with direct routes for homeowners who need to speak to a roofer or request a survey.",
      sections: [
        {
          heading: "A clear route for each roofing job",
          body: "Separate pages cover new roofs, flat roofs, roof repairs, chimney work and guttering. The homepage introduces those services together so a homeowner can go straight to the work they need.",
        },
        {
          heading: "Calls and survey requests",
          body: "The phone number is visible at the top of the page. A survey enquiry collects contact details, postcode and the type of roofing work so the team has the basics for a follow-up.",
        },
        {
          heading: "Coverage and examples of work",
          body: "The coverage section lists London areas by region, and the gallery gives visitors examples of flat roofs, new roofs and chimney work before they enquire.",
        },
      ],
    },
    evidence: "The screenshots show the published K&A Capital Roofing design and service section. Lead volumes and ranking outcomes have not been measured for this case study.",
    imageAlt: "K&A Capital Roofing London redesigned homepage with roofing services and phone and survey actions",
    detailAlt: "K&A Capital Roofing service cards for guttering, chimney repairs and new roofs",
  },
  {
    slug: "tim-paints-tiles",
    name: "TIM Paints & Tiles",
    type: "Landing Page · Quote Journey",
    headline: "A focused landing page for bathroom renovation enquiries in London.",
    sector: "Bathroom renovation", location: "London",
    website: "https://quote.timpaintsandtiles.co.uk/",
    challenge: "Give bathroom-renovation visitors a focused overview of the work available and a simple way to explain their project.",
    strategy: ["Keep the page centred on bathroom renovation", "Connect services, project imagery and the working process", "Offer a project form alongside phone, email and WhatsApp links"],
    deliverables: ["Renovation landing page", "Service and project sections", "Structured quote enquiry journey"],
    evidence: "The public landing page brings renovation information and several contact routes together without requiring visitors to search through a larger site.",
    imageAlt: "TIM bathroom renovation landing page with London service information and a free quote form",
    detailAlt: "TIM bathroom renovation landing page showing service or project details",
  },
  {
    slug: "prestige-painters",
    name: "Prestige Painters",
    type: "Web Design · Service Presentation",
    headline: "A distinctive digital presence for a London painting and decorating business.",
    sector: "Painting & decorating", location: "London",
    website: "https://prestigepainters.co.uk/",
    challenge: "Present interior and exterior painting services with a recognisable visual identity and a clear route to viewing work or requesting a quote.",
    strategy: ["Carry the black-and-gold identity through the website", "Make the main painting services easy to browse", "Connect project viewing with direct enquiry options"],
    deliverables: ["Branded service website", "Painting service presentation", "Gallery and contact journeys"],
    evidence: "The live design combines service information, a work gallery and direct contact links. Website claims shown in captures belong to the client, not measured WD Marketing results.",
    imageAlt: "Prestige Painters black and gold homepage with painting services and quote links",
    detailAlt: "Prestige Painters London website service presentation",
  },
  {
    slug: "naranj-glasgow",
    name: "Naranj Restaurant",
    type: "Web Design · Local SEO",
    headline: "Connecting Glasgow diners with Naranj’s food, atmosphere and reservations.",
    sector: "Restaurant & hospitality", location: "Glasgow",
    website: "https://naranj.co.uk/",
    challenge: "Give a local restaurant a welcoming online presence that helps new diners discover the food and plan a visit.",
    strategy: ["Reflect the restaurant through real food and interior photography", "Make the menu and reservations easy to reach", "Support relevant local restaurant discovery"],
    deliverables: ["Restaurant website", "Menu and reservation journey", "Local SEO"],
    evidence: "Naranj uses the website to introduce its food and welcome new diners, with direct access to the menu and reservations.",
    imageAlt: "Naranj Glasgow website showing the restaurant interior and menu and reservation links",
    detailAlt: "Naranj Restaurant website introducing Middle Eastern and Kurdish food",
  },
  {
    slug: "london-marble-stone",
    name: "London Marble Stone",
    type: "Web Design · Local SEO",
    headline: "A service-led website for marble restoration and stone polishing across London.",
    sector: "Marble & stone restoration", location: "London",
    website: "https://londonmarblestone.co.uk/",
    challenge: "Make specialist restoration services and local coverage easy to explore, supported by visible examples of the work.",
    strategy: ["Organise the website around services and areas", "Give project examples a prominent place", "Connect browsing with quote, phone and WhatsApp options"],
    deliverables: ["Service website", "Local service architecture", "Project gallery and enquiry routes"],
    story: {
      "eyebrow": "Marble restoration website · Project insight",
      "title": "A WordPress-to-Astro rebuild that kept every ranking URL and added measurable enquiries",
      "intro": "London Marble Stone restores, polishes and repairs marble and natural stone across London. Its old WordPress site had years of pages and URLs with search history, so the rebuild had to keep that visibility while making the site faster, easier to manage and able to show which enquiries came from which source.",
      "sections": [
        {
          "heading": "No lost URLs",
          "body": "Before the switch we mapped every URL Google had recorded in Search Console. The new site keeps all 167 URLs that existed before the rebuild, and any changed address redirects in a single step, enforced both in Cloudflare and in the application. The sitemap now lists 182 URLs, including a wood floor section with fifteen service and locality pages published in November 2026."
        },
        {
          "heading": "Pages generated from structured data",
          "body": "Services, areas and projects are generated from structured data rather than copied page by page. Each page carries its canonical URL and LocalBusiness, Service, Breadcrumb and FAQ structured data, and empty area pages were given useful local guidance instead of placeholder text."
        },
        {
          "heading": "Enquiries that are verified and counted",
          "body": "The quote form posts to a Cloudflare Worker that validates each enquiry, filters bots with a honeypot and Cloudflare Turnstile, and emails the business. Google Tag Manager runs with Consent Mode v2 in advanced mode: when a visitor declines cookies, Google receives only cookieless signals, so conversions can still be modelled without tracking anyone. Quote requests, phone taps and WhatsApp taps are separate Google Ads conversion actions under a dedicated campaign goal, and the business's Google Business Profile is linked so the ads can appear on Google Maps."
        },
        {
          "heading": "Tested before every release",
          "body": "The site is built with Astro, TypeScript and Tailwind CSS on Cloudflare Workers. A suite of 55 automated tests covers routes, redirects, lead validation, SEO output and consent behaviour, and runs before each release. Ranking and enquiry results will be published only once they are measured and approved by the client."
        }
      ]
    },
    evidence: "Visitors can explore restoration services, London coverage and project examples before choosing how to contact the business.",
    imageAlt: "London Marble Stone homepage with marble restoration services and contact options",
    detailAlt: "London Marble Stone website showcasing stone restoration projects",
  },
  {
    slug: "floor-care-london",
    name: "FloorCare London",
    type: "Bespoke Web Design · Development · Local SEO",
    headline: "A bespoke, responsive floor restoration website designed around surface discovery and customer enquiries in London.",
    sector: "Floor cleaning & restoration", location: "London, United Kingdom",
    website: "https://floorcarelondon.co.uk/",
    challenge: "FloorCare London needed a premium digital experience that explains specialist restoration for marble, natural stone, terrazzo, concrete and tile, helps residential and commercial customers identify the right treatment, and makes requesting a free assessment straightforward.",
    strategy: [
      "Create a distinctive visual identity using deep navy, warm gold, immersive floor photography and bold editorial typography.",
      "Design responsive desktop and mobile journeys with a floor-type and property selector, compact navigation and persistent mobile contact actions.",
      "Structure specialist service and London location pages around customer search intent, with clear headings and descriptive content.",
      "Bring assessment requests, telephone and WhatsApp contact options into the browsing journey to reduce enquiry friction.",
      "Develop a custom static architecture without a WordPress runtime, using Node.js build tooling and Cloudflare Workers delivery."
    ],
    deliverables: [
      "Bespoke responsive website and visual design",
      "Custom HTML, CSS and JavaScript development",
      "Surface and property discovery interface",
      "Mobile-first enquiry navigation and free assessment journey",
      "Service and London-area content architecture for local SEO",
      "Static build pipeline and Cloudflare Workers deployment architecture",
      "Higgsfield portfolio and social campaign artwork"
    ],
    technology: ["HTML5", "CSS3", "JavaScript (ES modules)", "Node.js", "Custom static site generation", "Cloudflare Workers"],
    story: {
      "eyebrow": "Floor restoration website · Project insight",
      "title": "A static rebuild that kept every route and put a working enquiry form on every service page",
      "intro": "FloorCare London grinds, polishes and restores marble, stone, terrazzo, concrete and tile floors for homes and commercial buildings. Its previous WordPress site relied on form and review plugins that had stopped working properly, so customers could reach dead ends exactly when they were ready to enquire.",
      "sections": [
        {
          "heading": "Migration without losing search history",
          "body": "We recovered 22 published routes and kept their original canonical URLs, including 11 service pages. 182 media records from WordPress were mapped to an optimised image library, producing 559 responsive image files, and old WordPress media links redirect to their new locations. Sitemap, robots rules, security headers and 404 handling are generated at build time, and only the thank-you page is kept out of Google."
        },
        {
          "heading": "Honest replacements for broken plugins",
          "body": "A broken review widget was replaced with a plain customer-reference block rather than a fake live review feed. The site no longer depends on animation libraries or third-party font and icon CDNs at runtime, and mobile galleries use native scroll-snap."
        },
        {
          "heading": "An enquiry form on every service page",
          "body": "Every service page, the homepage, Quote and Contact pages carry the same lead form. Submissions go to a Cloudflare Worker that validates them, emails the owner with the customer as reply-to and sends the customer an automatic reply from an authenticated company address. The Google Ads campaign is limited to floor grinding and polishing searches and has its own conversion goal, so bidding learns only from this site's enquiries. A launch-gate test suite checks indexability, sitemap, links and assets before each deployment."
        }
      ]
    },
    evidence: "The project screenshots document the desktop and mobile experience, surface selector, assessment actions and structured service navigation. Google Search Console is used to monitor organic visibility; ranking, traffic uplift and conversion outcomes are not attributed to the redesign without a comparable baseline and approved evidence.",
    imageAlt: "FloorCare London bespoke website design showcased on desktop and mobile devices in a Higgsfield portfolio mockup",
    detailAlt: "FloorCare London responsive website design campaign artwork by WD Marketing",
  },
];

export const portfolioAdditions: Project[] = capturedProjects.map(({ detailAlt, ...project }) => ({
  ...project,
  ...(project.slug === "floor-care-london" ? {
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3GEucVxZY0sRqYaixUorECNXN6a/hf_20261124_113203_ffae63a0-d6cb-4d0b-a41a-7e84d99551de.png",
    gallery: [
      { src: "https://d8j0ntlcm91z4.cloudfront.net/user_3GEucVxZY0sRqYaixUorECNXN6a/hf_20261124_113203_ffae63a0-d6cb-4d0b-a41a-7e84d99551de.png", alt: project.imageAlt, width: 1600, height: 900 },
      { src: "https://d8j0ntlcm91z4.cloudfront.net/user_3GEucVxZY0sRqYaixUorECNXN6a/hf_20261124_113201_035135ce-46ef-4cc0-b629-e23227762c6c.png", alt: detailAlt, width: 1024, height: 1280 },
    ],
  } : {
  image: `/images/projects/${project.slug}/homepage.webp`,
  gallery: [
    { src: `/images/projects/${project.slug}/homepage.webp`, alt: project.imageAlt, width: 1800, height: 1200 },
    { src: `/images/projects/${project.slug}/details.webp`, alt: detailAlt, width: 1800, height: 1200 },
  ],
  }),
}));
