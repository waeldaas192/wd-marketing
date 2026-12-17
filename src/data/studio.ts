// Presentation settings are decorative. The screens come from existing WD project files.
export const studio = {
  "stone-pro-worktops": {
    art: "stone", title: "Stone Pro Worktops", label: "Worktop catalogue",
    screen: "stone-pro/stone-pro-worktops-london-case-study",
    detail: "stone-pro/stone-pro-worktops-colour-gallery",
    phone: "stone-pro/stone-pro-worktops-mobile-experience",
    alt: "Stone Pro Worktops homepage with a fitted kitchen and free quote button",
    detailAlt: "Stone Pro Worktops colour library with search and filters for material, colour, pattern and supplier",
    question: "Which stone will suit my kitchen?",
    answer: "Customers can compare colours in finished kitchens, narrow the range by material and ask for a quote on a particular finish.",
    action: "Colour library"
  },
  "bunyan-london": {
    art: "bunyan", title: "Bunyan London", label: "Construction website",
    screen: "bunyan-london/bunyan-london-construction-website-mockup",
    detail: "bunyan-london/bunyan-london-responsive-mobile-website",
    phone: "bunyan-london/bunyan-london-responsive-mobile-website",
    alt: "Bunyan London design mockup with its quote form and mobile view",
    detailAlt: "Bunyan London on a phone with the project enquiry action in view",
    question: "Can this builder take on my project?",
    answer: "The first screen puts the builder’s offer and the quote form together. On a phone, the project button sits directly under the introduction.",
    action: "Phone view"
  },
  "exp-auto-parts": {
    art: "exp", title: "EXP Auto Parts", label: "Ecommerce",
    screen: "exp-auto-parts/exp-auto-parts-ecommerce-desktop",
    detail: "exp-auto-parts/exp-auto-parts-product-catalogue",
    alt: "EXP Auto Parts homepage with make, model and vehicle selection",
    detailAlt: "An air strut listing with a part number, price and vehicle compatibility check",
    question: "Will this part fit my car?",
    answer: "Shoppers start with their vehicle, then check the part code and compatibility on the product page before adding it to the basket.",
    action: "Product page"
  },
  "classic-kitchens-bathrooms-crm": {
    art: "classic", title: "Classic Kitchens & Bathrooms", label: "Custom CRM",
    screen: "classic-kitchens-bathrooms/classic-crm-meta-leads",
    detail: "classic-kitchens-bathrooms/classic-crm-pipeline",
    alt: "Classic CRM showing the Meta enquiry list with demonstration data",
    detailAlt: "Classic sales pipeline organised into follow-up stages with demonstration data",
    question: "Who is following up each lead?",
    answer: "The team can open a Meta enquiry, check the conversation and move the job towards a quotation. The screens use demonstration data.",
    action: "Sales pipeline"
  },
  "london-marble-stone": {
    art: "london", title: "London Marble Stone", label: "Restoration portfolio",
    screen: "london-marble-stone/homepage", detail: "london-marble-stone/details",
    alt: "London Marble Stone service introduction and enquiry options",
    detailAlt: "London Marble Stone portfolio showing floor and staircase work in London",
    question: "Have they worked on a floor like mine?",
    answer: "A visitor can move from the restoration service to a completed London project, see the surface involved and ask about similar work.",
    action: "Project gallery"
  },
  "marble-stone-polishing": {
    art: "polish", title: "Marble & Stone Polishing", label: "Campaign landing pages",
    screen: "marble-stone-polishing/homepage", detail: "marble-stone-polishing/details",
    alt: "Marble and Stone Polishing London service website with contact options",
    detailAlt: "Restoration work and contact options on the client’s service website",
    question: "What happens after an ad click?",
    answer: "Each ad group has a relevant landing page. A saved request has its own reference, so the business can separate enquiries from taps on a contact link.",
    action: "Service detail"
  },
} as const;
export type StudioSlug = keyof typeof studio;
export function isStudio(slug: string): slug is StudioSlug {
  return Object.prototype.hasOwnProperty.call(studio, slug);
}
export const studioOrder = Object.keys(studio) as StudioSlug[];
export const studioScreen = (name: string) => "/images/projects/" + name + ".webp";
