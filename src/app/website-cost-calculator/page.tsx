import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { websitePlans } from "@/data/pricing";
import { Comparison } from "./Comparison";
import styles from "./cost.module.css";

const path = "/website-cost-calculator";
export const metadata = pageMetadata("UK Website Cost Calculator | Compare Two Quotes",
  "Compare two website quotes in pounds over one, two or three years. Include hosting, maintenance, domain renewals and setup fees. No email required.", path);

export default function WebsiteCostCalculator() {
  const examples = websitePlans.map(plan => ({
    name: plan.name,
    price: plan.price.replace(/^£/, "").replaceAll(",", ""),
    monthly: plan.unit === "/month",
    scope: plan.includes.join(" · "),
  }));
  return <>
    <Breadcrumbs items={[{label:"Pricing",href:"/pricing"},{label:"Website cost calculator",href:path}]}/>
    <div className={`container ${styles.shell}`}>
      <header className={styles.head} data-wd-band>
        <p className="eyebrow">Budget planner / GBP</p>
        <h1>UK website cost calculator</h1>
        <p>Compare a one-off build with a monthly plan, or enter two quotes of your own. See what you would pay in the first year and what it costs to keep the site running.</p>
      </header>
      <Comparison examples={examples}/>
      <section className={styles.guide} aria-labelledby="method-title">
        <h2 id="method-title">How to compare like for like</h2>
        <div>
          <h3>Count every fee once</h3>
          <p>Year one includes setup, twelve monthly payments and one year of annual charges. Each further year repeats the monthly and annual costs. If hosting is bundled, leave its separate field at zero. Use the same VAT basis for both quotes. The calculator applies no tax adjustments.</p>
          <h3>Check what happens after launch</h3>
          <p>Ask each supplier what it costs to add a new project gallery, who owns the domain and whether you can move the site. Confirm support, minimum term, renewal increases and any exit fees in writing. This comparison assumes constant fees and does not set a contract length.</p>
          <h3>What if I need a larger site?</h3>
          <p>For an online shop, migration or custom integration, get an itemised quote and choose “My own quote”. Use the setup field for one-off development and the annual field for recurring licences. Allow separately for variable costs such as transaction fees.</p>
          <p><Link href="/insights/website-cost-uk">Read the UK website cost guide</Link> · <Link href="/pricing#websites">Check WD plan inclusions</Link></p>
          <Link className="button button-primary" href="/contact?service=website">Request a written quote</Link>
        </div>
      </section>
    </div>
  </>;
}
