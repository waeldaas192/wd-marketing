import type { ServiceId } from "../lib/enquiry-options";
import type { InsightSection } from "./insight-content";

export const buyingGuides = [
  {
    "slug": "website-cost-uk",
    "category": "Web Design",
    "title": "How much does a website cost in the UK?",
    "seoTitle": "Website Cost UK | Five Pages vs Monthly Plans",
    "summary": "Compare a £350 five-page build with monthly website plans. Work out first-year costs and see which extras to check before you sign a quote.",
    "date": "2026-12-16",
    "read": "2 min",
    "image": "/images/studio/bunyan.webp",
    "imageAlt": "Brick extension with tall glazing and oak detailing"
  },
  {
    "slug": "google-ads-management-cost-uk",
    "category": "Paid Acquisition",
    "title": "How much does Google Ads management cost in the UK?",
    "seoTitle": "Google Ads Management Fees UK | Budget Examples",
    "summary": "Separate Google’s click costs from your agency fee. Use a worked UK service-business example to compare cost per enquiry, quote and signed job.",
    "date": "2026-12-16",
    "read": "2 min",
    "image": "/images/studio/polish.webp",
    "imageAlt": "Professional stone floor polisher on a reflective marble floor"
  },
  {
    "slug": "wordpress-vs-custom-coded-websites",
    "category": "Web Design",
    "title": "WordPress vs a custom-coded website",
    "seoTitle": "WordPress vs Custom Code | A UK Business Guide",
    "summary": "Choose a website by testing a real editing job, a difficult customer journey and the cost of handing the site to a new supplier.",
    "date": "2026-12-16",
    "read": "2 min",
    "image": "/images/studio/stone.webp",
    "imageAlt": "A selection of quartz and stone samples showing different finishes"
  },
  {
    "slug": "ecommerce-website-cost-uk",
    "category": "Ecommerce",
    "title": "How much does an ecommerce website cost in the UK?",
    "seoTitle": "Ecommerce Website Costs UK | A Shop Quote Guide",
    "summary": "Price a UK online shop using a sample catalogue, order tests and a first-year cost calculation. See how variants and a migration change the brief.",
    "date": "2026-12-16",
    "read": "2 min",
    "image": "/images/studio/exp.webp",
    "imageAlt": "Close detail of a machined brake disc and blue caliper"
  },
  {
    "slug": "google-ads-vs-meta-ads-uk",
    "category": "Paid Acquisition",
    "title": "Google Ads or Meta Ads for a UK local business?",
    "seoTitle": "Google Ads vs Meta Ads | UK Service Businesses",
    "summary": "Compare an urgent repair with a planned renovation. See how to choose a first campaign and judge it by qualified enquiries and signed work.",
    "date": "2026-12-16",
    "read": "2 min",
    "image": "/images/studio/classic.webp",
    "imageAlt": "Forest green cabinetry and brass detailing in a kitchen"
  }
];

export const buyingGuideContent: Record<string,InsightSection[]> = {
  "website-cost-uk": [
    {
      "id": "first-year",
      "title": "Compare a year of costs",
      "paragraphs": [
        "At WD Marketing, a website of up to five pages starts at £350 as a one-off build. Our two monthly options are £40 for Website Care and £120 for Website Growth. These are our published fees for different scopes. A quote from another studio may include a very different mix of design, hosting and updates.",
        "For a twelve-month comparison, the monthly fees add up to £480 or £1,440. Hosting is separate on both monthly plans. Ask for the hosting cost on any one-off proposal as well. Multiplying by twelve is a planning exercise, without assuming a contract length or a right to cancel."
      ],
      "bullets": [
        "£350 once for a small site with up to five pages.",
        "£480 over twelve months for design, maintenance and small edits.",
        "£1,440 over twelve months for design, maintenance, larger changes and ongoing content work."
      ],
      "links": [
        {
          "label": "Compare two quotes in the website cost calculator",
          "href": "/website-cost-calculator"
        },
        {
          "label": "Compare the current website plans",
          "href": "/pricing#websites"
        }
      ]
    },
    {
      "id": "pages",
      "title": "Decide what your five pages should do",
      "paragraphs": [
        "Imagine a London builder who mostly wants kitchen extensions. I would start with a home page, an extension service page, completed projects, an explanation of how the firm works and a contact page. The service page answers the homeowner’s first questions. The project page gives them evidence to discuss with their partner.",
        "Now ask whether each project opens on its own address. Six individual case studies, a portfolio index and a filter are a different job from one gallery. That single question can explain a surprising difference between two prices."
      ],
      "links": [
        {
          "label": "See the Bunyan London quote journey",
          "href": "/work/bunyan-london"
        }
      ]
    },
    {
      "id": "changes",
      "title": "Price a change you actually make",
      "paragraphs": [
        "Ask the designer what happens when you finish a job and want to add eight photos, a short customer quote and a new service area. Find out who prepares the images, who writes the copy and whether the layout already supports it.",
        "If the business changes prices twice a year, a one-off build with occasional paid edits may make sense. If your team publishes projects every Friday, compare a content management system with a maintenance plan. Allow for the time someone on your side will spend preparing each update."
      ],
      "links": [
        {
          "label": "Compare WordPress and a custom build",
          "href": "/insights/wordpress-vs-custom-coded-websites"
        }
      ]
    },
    {
      "id": "brief",
      "title": "Get a comparable written quote",
      "paragraphs": [
        "Give each designer the same page list, one sample project, your existing URL and the action you want a visitor to take. If you already get enquiries from Google, ask how the designer will identify valuable URLs and test them after launch.",
        "Get domain access, maintenance, third-party subscriptions and future handover in writing. If the website needs a product database, payments or a private sales dashboard, ask for a separate scope before comparing the total."
      ],
      "links": [
        {
          "label": "Discuss a website with Wael",
          "href": "/contact?service=website"
        },
        {
          "label": "Explore our web design projects",
          "href": "/services/web-conversion#web-work"
        }
      ]
    }
  ],
  "google-ads-management-cost-uk": [
    {
      "id": "two-costs",
      "title": "Separate the fee from the spend",
      "paragraphs": [
        "Our Google Ads management fee is £400 per month. You pay Google directly for media spend. If you plan £1,200 in ad spend for a month, the combined amount is £1,600 before any separate website, call tracking or production costs.",
        "A management proposal can use a fixed price, a percentage of spend or a combination. For a percentage quote, ask what happens when you reduce spend in a quiet month. For a fixed fee, ask which campaigns and countries it covers. Two proposals can have the same monthly total and offer different levels of work."
      ],
      "links": [
        {
          "label": "Review Google Ads management",
          "href": "/services/paid-acquisition"
        }
      ]
    },
    {
      "id": "worked-example",
      "title": "Follow the same enquiries through to sales",
      "paragraphs": [
        "Suppose a flooring company spends £1,200 on clicks and receives 30 distinct enquiries. Twelve are in its area for a service it offers. Six receive a quote and two accept. These figures illustrate the calculation. They are unrelated to any client campaign.",
        "Media spend alone works out at £40 per enquiry. Including the £400 management fee, the combined cost is about £53.33 per enquiry, £133.33 per qualified opportunity and £800 per signed job. A campaign can look affordable at the first stage and expensive at the last."
      ],
      "bullets": [
        "Use unique enquiries and remove tests or duplicate calls.",
        "Keep jobs connected to the enquiry month even if they close later.",
        "Compare the cost of winning a job with the contribution left after labour and materials."
      ],
      "links": [
        {
          "label": "Try the media-spend calculator",
          "href": "/services/paid-acquisition#lead-report"
        }
      ]
    },
    {
      "id": "review",
      "title": "Ask what changed last month",
      "paragraphs": [
        "Request a specific example of a search term excluded, a location changed or a page improved, and ask what prompted the decision. A stone restoration business might see searches for polishing equipment alongside requests for a professional visit. Those two customers need different things.",
        "Ask how completed forms are separated from button clicks and how answered calls are checked. If a phone call and a form come from the same homeowner, your sales report needs a way to group them. An ad platform may still show two separate actions."
      ],
      "links": [
        {
          "label": "See the Marble & Stone Polishing tracking example",
          "href": "/work/marble-stone-polishing"
        }
      ]
    },
    {
      "id": "starting",
      "title": "Plan the first review",
      "paragraphs": [
        "Bring one recent month of media costs and a simple count of suitable enquiries, quotes and jobs. Leave customer details out. I would first check the service areas, the searches that consumed spend and the page someone reached after clicking.",
        "If the account is new, write down the jobs you want and the jobs you turn away. Decide who will respond to enquiries before paying for traffic. Give a small campaign enough room to answer one commercial question before adding another service."
      ],
      "links": [
        {
          "label": "Request an existing campaign review",
          "href": "/contact?service=google-ads&campaign=existing"
        },
        {
          "label": "Plan a new campaign",
          "href": "/contact?service=google-ads&campaign=new"
        }
      ]
    }
  ],
  "wordpress-vs-custom-coded-websites": [
    {
      "id": "editing",
      "title": "Start with next Monday’s update",
      "paragraphs": [
        "If a member of staff needs to publish project photos and service pages every week, I would usually start by considering WordPress. If the main task is to route a complicated enquiry or connect a customer portal to an existing system, I would prototype that part before choosing the platform.",
        "WordPress can be built around bespoke designs. A custom-coded front end can also have an editor behind it. The useful question is who will change each part of the website after launch, and how much control they actually need."
      ],
      "links": [
        {
          "label": "See our website build options",
          "href": "/services/web-conversion#web-types"
        }
      ]
    },
    {
      "id": "trial",
      "title": "Give both suppliers the same editing test",
      "paragraphs": [
        "Take one completed kitchen project. Ask the person responsible for updates to add a title, select a worktop finish, arrange six photos, write a caption and publish a link to the right service. Watch where they need help. An editor who can complete that task safely has more useful control than one with access to every layout setting.",
        "A fixed project template is often enough. Make the common fields obvious and keep layout rules consistent. If the business wants a different design for every campaign, ask to see how a new landing page is created and reviewed before publication."
      ],
      "bullets": [
        "Can the editor preview the phone layout?",
        "Can they correct a mistake without calling a developer?",
        "Can they find older jobs by material, location or service?"
      ]
    },
    {
      "id": "integration",
      "title": "Find the part that needs custom work",
      "paragraphs": [
        "A worktop supplier may want customers to filter finishes by material and send a chosen colour with a quote request. A kitchen studio may need the whole team to see the latest phone call, quotation and follow-up. These are different problems even if the public websites look similar.",
        "Ask the designer to demonstrate one complete journey. For a catalogue, trace a selection through to the enquiry. For a CRM, trace the record to the person who follows it up. Decide which parts can use established tools and which require a dedicated build."
      ],
      "links": [
        {
          "label": "Explore the Stone Pro catalogue",
          "href": "/work/stone-pro-worktops"
        },
        {
          "label": "See the Classic CRM",
          "href": "/work/classic-kitchens-bathrooms-crm"
        }
      ]
    },
    {
      "id": "handover",
      "title": "Compare maintenance on equal terms",
      "paragraphs": [
        "For WordPress, establish who owns plugin licences, tests updates and restores a backup. For a custom build, ask about the code repository, hosting, dependency updates and how another developer would deploy changes. Both approaches need an owner after launch.",
        "If your current website already brings in work, include a list of important pages in the brief. Ask the new supplier to retain useful URLs and test the enquiry form after any move. Compare first-year cost using the same editing workload and handover requirements."
      ],
      "links": [
        {
          "label": "Compare first-year website costs",
          "href": "/insights/website-cost-uk"
        },
        {
          "label": "Ask about a redesign",
          "href": "/contact?service=website"
        }
      ]
    }
  ],
  "ecommerce-website-cost-uk": [
    {
      "id": "total",
      "title": "Work out the full first-year bill",
      "paragraphs": [
        "For a shop, I would ask for four figures before comparing quotes. What does the build cost? What does it cost to keep the shop running? Which charges grow with orders? What work does your team have to do? WD Marketing quotes ecommerce projects individually after a written scope.",
        "Here’s a calculation with sample numbers, purely to compare proposals. Imagine a £3,000 build, £80 a month in running costs and £300 of product preparation. That is £4,260 in the first year before payment charges, shipping and advertising. If the same project needs a £700 migration, the total becomes £4,960. These figures are illustrative and carry no implied WD price or UK market average."
      ],
      "links": [
        {
          "label": "Explore ecommerce web design",
          "href": "/services/ecommerce-web-design"
        }
      ]
    },
    {
      "id": "data",
      "title": "Count sellable combinations",
      "paragraphs": [
        "A shop with 40 styles, five sizes and three colours could have up to 600 stock combinations. Each one might need its own code, availability and image. Ask whether the quoted price covers the product layout alone, the initial upload or a repeatable import workflow.",
        "For vehicle parts the problem changes. One part might fit several models. If the compatibility information is inconsistent, the team needs to agree how it should be cleaned and who will check it. Show the developer three examples before they estimate the import."
      ],
      "bullets": [
        "One simple item with a single price.",
        "One item with sizes, colours or compatible models.",
        "One item that is unavailable, made to order or subject to special delivery."
      ],
      "links": [
        {
          "label": "See the EXP Auto Parts product journey",
          "href": "/services/ecommerce-web-design#shop-example"
        },
        {
          "label": "Read the EXP Auto Parts case study",
          "href": "/work/exp-auto-parts"
        }
      ]
    },
    {
      "id": "checkout",
      "title": "Test the exceptions in an order",
      "paragraphs": [
        "Try buying a product on a phone using a postcode outside the standard delivery area. Then place two items with different dispatch times in the basket. Decide what the shop should show before payment and which notifications the warehouse needs.",
        "Ask who sets the shipping rules, connects payments and checks a refund. If the business already uses stock software, ask what happens when two customers try to buy the final unit. List any paid extensions against the exact job they do."
      ],
      "links": [
        {
          "label": "Compare build approaches",
          "href": "/insights/wordpress-vs-custom-coded-websites"
        }
      ]
    },
    {
      "id": "migration",
      "title": "Allow for the move from an existing shop",
      "paragraphs": [
        "List which product URLs bring customers in and identify the closest replacement for any category that is changing. Agree what happens to discontinued products and decide whether previous orders must remain available to customers.",
        "Request a trial import, a count of successful and failed rows and a way to correct mistakes before launch. Compare quotes only once both suppliers have priced the same data work, order checks and handover."
      ],
      "links": [
        {
          "label": "Send a shop brief",
          "href": "/contact?service=ecommerce"
        }
      ]
    }
  ],
  "google-ads-vs-meta-ads-uk": [
    {
      "id": "moment",
      "title": "What starts the purchase?",
      "paragraphs": [
        "If a customer is searching for someone to repair a chipped marble step this week, I would test Google Search first. If the business sells complete kitchen renovations and has a strong set of finished projects, I would consider a visual Meta campaign that helps homeowners picture the change.",
        "Start with the last five jobs you actually wanted. What words did the customers use? Did they know the name of the service, ask a neighbour for a recommendation or save an example of a finish? Choose a channel that fits how those conversations began."
      ],
      "links": [
        {
          "label": "Explore Google Ads management",
          "href": "/services/paid-acquisition"
        },
        {
          "label": "Explore Facebook and Instagram ads",
          "href": "/services/meta-ads"
        }
      ]
    },
    {
      "id": "search",
      "title": "For Search, match the job and the location",
      "paragraphs": [
        "A paid click on a search for a marble repair in London should reach a page covering that repair. Show a relevant project, explain which materials the team works on, and give the visitor a way to describe the damage. Someone comparing polishing machines is a different buyer.",
        "Review the language behind unsuitable enquiries. If several callers request a service you do not offer, check both the search terms and the wording of the ad before changing the entire budget."
      ],
      "links": [
        {
          "label": "Use the landing page checklist",
          "href": "/insights/landing-page-before-more-ad-spend"
        }
      ]
    },
    {
      "id": "social",
      "title": "For Meta, show the project and set expectations",
      "paragraphs": [
        "A kitchen campaign can start with the finished room, show a practical storage detail and explain the area covered. If you have an agreed minimum job size, make it clear before the form. Ask for the postcode area and the intended timescale only if your team will use them.",
        "A quick form can collect interest before a homeowner has chosen a contractor. Decide who will follow up and how the caller will remind them which project they saw. Record genuine conversations, out-of-area requests and duplicate contacts separately."
      ],
      "links": [
        {
          "label": "See a kitchen company’s CRM workflow",
          "href": "/work/classic-kitchens-bathrooms-crm"
        }
      ]
    },
    {
      "id": "comparison",
      "title": "Compare the cost of a suitable job",
      "paragraphs": [
        "Here is a hypothetical comparison using media spend alone. Campaign A spends £600, receives 20 requests and produces six qualified enquiries. Campaign B spends £600, receives 50 requests and produces four qualified enquiries. B costs £12 per request against £30 for A. Once you check suitability, A costs £100 per qualified enquiry against £150 for B.",
        "Neither campaign has won the comparison yet. Look at quotes, jobs won and the contribution from each job over a comparable sales cycle. Include management and creative costs in the final decision. If the sample is small, check individual outcomes before you move budget."
      ],
      "links": [
        {
          "label": "Test a different mix of enquiries",
          "href": "/services/meta-ads#lead-report"
        },
        {
          "label": "Compare management fees",
          "href": "/pricing"
        }
      ]
    }
  ]
};

export const guideEnquiries: Partial<Record<string, ServiceId>> = {
  "seo-that-generates-leads": "seo",
  "technical-seo-audit-checklist-london": "technical-seo",
  "why-google-is-not-indexing-my-website": "technical-seo",
  "canonical-tags-duplicate-urls": "technical-seo",
  "core-web-vitals-website-speed-seo": "technical-seo",
  "landing-page-before-more-ad-spend": "cro",
  "website-cost-uk": "website",
  "google-ads-management-cost-uk": "google-ads",
  "wordpress-vs-custom-coded-websites": "website",
  "ecommerce-website-cost-uk": "ecommerce",
  "google-ads-vs-meta-ads-uk": "help"
};
