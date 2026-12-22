import { ServicePage, type ServicePageData } from "@/components/ui/ServicePage";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicePages } from "@/data/servicePages";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";

const description="Connect GA4 and Google Tag Manager to the way you handle enquiries. Track form errors, confirmed requests and the route from a new lead to a quote.";
export const metadata=pageMetadata("GA4, GTM, CRM & Marketing Automation",description,"/services/growth-infrastructure");

const infrastructurePageData = {
  ...servicePages.infrastructure,
  primaryCta: "Discuss my tracking setup",
  related: {
    eyebrow: "From enquiry to quote",
    title: "Which enquiries made it into your diary?",
    links: [
      { label: "Classic Kitchens & Bathrooms · From a Meta enquiry to a quote", href: "/work/classic-kitchens-bathrooms-crm" },
      { label: "How we test a two-step quote form", href: "/services/conversion-rate-optimisation#quote-check-title" },
      { label: "The growth stack for a local service business", href: "/insights/growth-stack-for-local-services" },
    ],
  },
} satisfies ServicePageData;

export default function Page(){return <><JsonLd data={serviceSchema({name:"Analytics, CRM & Automation",description,pathname:"/services/growth-infrastructure",serviceType:"Analytics, CRM & Automation"})}/><Breadcrumbs items={[{label:"Services",href:"/services"},{label:"Growth Infrastructure",href:"/services/growth-infrastructure"}]}/><ServicePage data={infrastructurePageData}/></>;}
