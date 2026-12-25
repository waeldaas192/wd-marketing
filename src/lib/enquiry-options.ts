export const options = [
  {id:"website", label:"Business website", value:"Website / Conversion", submit:"Request my website quote", prompt:"Is this a new website or a redesign? What should visitors do when they arrive?"},
  {id:"ecommerce", label:"Online shop", value:"Ecommerce", submit:"Request my shop quote", prompt:"What do you sell, roughly how many products are there, and do you have a shop already?"},
  {id:"google-ads", label:"Google Ads", value:"Google Ads / Paid Acquisition", submit:"Request my Google Ads review", prompt:"What do you sell, which areas do you cover and what makes an enquiry worth following up?"},
  {id:"meta-ads", label:"Facebook & Instagram Ads", value:"Meta Ads", submit:"Discuss my Meta campaigns", prompt:"What do you sell and where? Would you like better leads, a new campaign or help with follow-up?"},
  {id:"seo", label:"SEO", value:"SEO / Organic Growth", submit:"Send my SEO enquiry", prompt:"Which services and areas would you like to be found for?"},
  {id:"help", label:"Help me choose", value:"Multiple services", submit:"Send my enquiry", prompt:"What would you like to improve, and what have you tried so far?"},
  {id:"cro", label:"Conversion optimisation", value:"Conversion optimisation", submit:"Review my website enquiries", prompt:"What would a good enquiry look like for your business?"},
  {id:"local-seo", label:"Local SEO", value:"Local SEO", submit:"Request my local SEO review", prompt:"Which service and area should customers find you for on Google Maps?"},
  {id:"technical-seo", label:"Technical SEO", value:"Technical SEO", submit:"Request my technical review", prompt:"What changed on your website, and when did you notice it?"},
  {id:"crm", label:"Tracking, CRM & automation", value:"Analytics / CRM / Automation", submit:"Discuss my tracking setup", prompt:"How do you track enquiries today, and what is missing?"},
  {id:"social", label:"Social media management", value:"Social media management", submit:"Discuss social media", prompt:"Which social channels do you want help managing?"}
] as const;
export type ServiceId = typeof options[number]["id"];
export const byId = (id: string | null) => options.find(item => item.id === id);
export const byService = (value: string) => options.find(item => item.value === value);
export const unsure = "Not sure yet";
export const campaignOptions = ["Yes","No","Not sure"];
export function isAdvertising(id?: string) { return id === "google-ads" || id === "meta-ads"; }
export function budgets(id?: string) {
  if (id === "website") return ["£350–£999","£1,000–£2,999","£3,000–£7,499","£7,500–£14,999","£15,000+","Monthly plan",unsure];
  if (id === "ecommerce") return ["Request a tailored quote",unsure];
  if (isAdvertising(id)) return ["Under £500","£500–£999","£1,000–£2,999","£3,000–£4,999","£5,000+",unsure];
  return [unsure];
}
export function budgetKind(service:string,budget:string) {
  const id=byService(service)?.id;
  if (!budgets(id).includes(budget)) return "Legacy budget";
  if (isAdvertising(id)) return "Monthly ad spend";
  if (budget==="Monthly plan") return "Website plan";
  return id==="website" || id==="ecommerce" ? "Project budget" : "Budget";
}
