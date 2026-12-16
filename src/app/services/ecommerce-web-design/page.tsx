import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowIcon } from "@/components/ui/Icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceLead } from "@/components/portfolio/ServiceLead";
import { ProjectStage } from "@/components/portfolio/ProjectStage";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { studio, studioScreen } from "@/data/studio";
import ui from "@/components/portfolio/ServiceLead.module.css";
import seo from "../seo/seo.module.css";
import s from "./shop.module.css";

const pathname = "/services/ecommerce-web-design";
const description = "London ecommerce website design for UK shops. Explore a working parts catalogue, plan product search and checkout, or get a quote for a shop migration.";
export const metadata = pageMetadata("Ecommerce Web Design London | UK Online Shops",description,pathname);
const example = studio["exp-auto-parts"];
const decisions = [
  ["Product range", "A T-shirt in four sizes and three colours can mean twelve stock records. Share a sample export so I can check product codes, variants, images and missing information.", "Catalogue structure and an agreed import scope"],
  ["Search and selection", "Which details do customers know before they arrive? A part number, a finish or a room size calls for a different route. I’ll map the filters, product comparisons and zero-result searches.", "Category, search and product layouts"],
  ["Basket and checkout", "For an in-stock part, show delivery choices and the order total before payment. A made-to-measure worktop may need a drawing and a quote instead. We’ll choose the right route for each range.", "Checkout or quote flow with agreed delivery rules"],
  ["Existing shop", "Moving an established store? Identify the product and category URLs that already bring customers in. Agree which ones to keep, which need redirects and what happens to discontinued stock.", "Migration list and launch checks"],
  ["After the sale", "Walk through one order from payment to dispatch. Agree where stock changes, who receives the order and how the team handles a cancellation or return.", "Order tests, handover and support options"],
];
const questions = [
  ["How much does an ecommerce website cost?", "I quote after reviewing the catalogue, checkout and any move from an existing shop. The £350 five-page offer covers a small business website. A shop has its own written scope. Platform subscriptions, hosting, payment fees and ongoing support should be listed separately."],
  ["Can you help with a WooCommerce shop?", "Send the current shop address, an example of a difficult product and the changes you need. I’ll review the catalogue and any essential extensions before recommending a WooCommerce rebuild, an alternative platform or a smaller change."],
  ["Can I sell some products and quote for others?", "Yes. We can plan direct checkout for fixed-price products and an enquiry route for items that need a survey, dimensions or a bespoke finish. The order and enquiry should be measured separately."],
  ["Can I move my current store without losing Google traffic?", "We’ll review the URLs that attract visits, preserve useful addresses where possible and test any redirects. I’ll also check product links, the sitemap and search visibility after launch. A migration can still change rankings."],
  ["What should I send for a first estimate?", "A shop link if you have one, the approximate number of products and variations, how you deliver, and an example of a product customers struggle to choose. Keep customer records and account passwords out of the form."],
];
export default function ShopDesign(){
  return <div className={seo.page+" "+seo.designPage}>
    <JsonLd data={serviceSchema({name:"Ecommerce web design in London",pathname,description,serviceType:"Ecommerce website design"})}/>
    <Breadcrumbs items={[{label:"Services",href:"/services"},{label:"Ecommerce web design",href:pathname}]}/>
    <ServiceLead shop/>
    <div className="container">
      <nav className={ui.belt} aria-label="On this page">
        <a href="#shop-example"><span>01</span> EXP Auto Parts</a><a href="#shop-scope"><span>02</span> What’s included</a><a href="#shop-catalogue"><span>03</span> Quote or checkout</a><a href="#shop-faq"><span>04</span> Questions</a>
      </nav>
    </div>
    <section className={seo.section} id="shop-example" aria-labelledby="shop-journey">
      <div className="container">
        <p className={ui.tag}>EXP Auto Parts · UK</p>
        <div className={s.head}>
          <h2 id="shop-journey">“Will this fit<br/> my car?”</h2>
          <p>A mechanic might arrive with a part code. A driver might only know their make and model. Both need to find the right item and check the fit before paying. Here’s how we handled that in a UK parts shop.</p>
        </div>
        <div className={s.spread}>
          <figure><Image src={studioScreen(example.screen)} width={1800} height={1200} sizes="(max-width:760px) 95vw, 610px" alt={example.alt}/><figcaption><strong>01 &nbsp; Find the right range</strong>Start with the vehicle to narrow the catalogue, or go straight to a part search from the header.</figcaption></figure>
          <figure><Image src={studioScreen(example.detail)} width={1800} height={1200} sizes="(max-width:760px) 95vw, 610px" alt={example.detailAlt}/><figcaption><strong>02 &nbsp; Check the exact item</strong>On this Mercedes air strut listing the driver can check the code, compatibility and price together, before adding it to the basket.</figcaption></figure>
        </div>
        <Link className={ui.jump} href="/work/exp-auto-parts">Read the EXP Auto Parts case study <ArrowIcon direction="up-right"/></Link>
      </div>
    </section>
    <section className={seo.approach} id="shop-scope" aria-labelledby="scope-title">
      <div className="container">
        <p className={ui.tag}>Ecommerce development · London and UK</p>
        <div className={s.head}><h2 id="scope-title">What goes into your quote?</h2><p>A shop with 2,000 tidy product records can be simpler to build than one with 50 made-to-order items. I’ll use your actual range to price the work and agree what you can manage in-house.</p></div>
        <div className={seo.deliverables}>{decisions.map(([title,copy,output],index)=><article key={title}><span className={seo.rowNumber}>0{index+1}</span><h3>{title}</h3><div><p>{copy}</p><p className={seo.output}><span>Scope</span>{output}</p></div></article>)}</div>
        <nav className={ui.divider} aria-label="Planning a shop"><Link className={ui.read} href="/insights/ecommerce-website-cost-uk">Compare ecommerce costs</Link><Link className={ui.read} href="/services/technical-seo-london">Plan a technical migration</Link></nav>
      </div>
    </section>
    <section className={seo.section} id="shop-catalogue" aria-labelledby="catalogue-title">
      <div className={"container "+ui.featureList}><article>
        <Link href="/work/stone-pro-worktops" className={ui.preview}><ProjectStage slug="stone-pro-worktops"/></Link>
        <div className={ui.featureBody}><p className={ui.tag}>Stone Pro Worktops</p><h2 id="catalogue-title">When a quote makes more sense.</h2><p>A kitchen worktop depends on dimensions, cut-outs and installation. A useful shopping journey can end with a chosen finish and a request for a measured price. See how Stone Pro lets homeowners compare real colours first.</p><Link className={ui.jump} href="/work/stone-pro-worktops">Explore the colour catalogue <ArrowIcon direction="up-right"/></Link></div>
      </article></div>
    </section>
    <section className={seo.approach} id="shop-faq" aria-labelledby="faq-title">
      <div className={"container "+seo.faqGrid}>
        <div><p className={seo.eyebrow}>Shop design questions</p><h2 id="faq-title">Before you build.</h2><Link className={ui.jump} href="/services/web-conversion">Looking for a business website? <ArrowIcon/></Link></div>
        <div className={seo.faqList}>{questions.map(([q,a])=><details key={q}><summary>{q}<span className={seo.disclosureIcon} aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
    <section className={seo.enquiry} data-cta-position="closing" aria-labelledby="shop-brief">
      <div className={"container "+seo.enquiryGrid}>
        <div><p className={seo.eyebrow}>Work directly with Wael</p><h2 id="shop-brief">Show me the hardest product to sell.</h2><p>Share a product link, roughly how many items you stock and whether you’re starting fresh or moving an existing shop. I’ll come back with the questions I need to scope your build.</p></div>
        <div className={seo.enquiryAction}><Link className={seo.primaryButton} href="/contact?service=ecommerce">Plan my online shop <ArrowIcon/></Link></div>
      </div>
    </section>
  </div>;
}
