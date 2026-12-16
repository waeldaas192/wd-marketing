import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/Icons";
import { PricingPlans, type Plan } from "@/components/pricing/PricingPlans";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import pricing from "@/components/pricing/pricing.module.css";
import industry from "@/components/industries/industry.module.css";

const description = "Social media management in London for Instagram, Facebook and LinkedIn: 20 posts a month, Reels, comment and DM replies and a monthly report, from £450 a month.";
export const metadata = pageMetadata("Social Media Management London | Instagram & LinkedIn", description, "/services/social-media-management");

const included: Plan[] = [
  { name: "Plan & design", icon: "pages", price: "20", unit: "posts a month", summary: "A monthly content calendar for your business, with every post designed for you.", includes: ["Monthly content calendar", "Post design", "Publishing on your behalf"], href: "/pricing", cta: "Compare packages" },
  { name: "Reels & video", icon: "growth", price: "Reels", unit: "", summary: "Short videos edited in Adobe Premiere Pro and After Effects.", includes: ["Short-form video editing", "Edited for Instagram and Facebook Reels"], href: "/pricing", cta: "Compare packages" },
  { name: "Replies & reporting", icon: "social", price: "Monthly", unit: "report", summary: "Your audience gets answers, and you see what happened each month.", includes: ["Replies to comments and DMs", "Monthly report"], href: "/pricing", cta: "Compare packages" },
];

const platforms = [
  { title: "Instagram", copy: "Posts, Reels, comments and DMs." , icon: <><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.8 7.2v.1"/></> },
  { title: "Facebook", copy: "Your business Page kept active and answered.", icon: <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6H14v-6h2.5l.5-3.5h-3V8Z"/> },
  { title: "LinkedIn", copy: "Company presence for B2B and trade audiences.", icon: <><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 10.5V16M8.5 8v.1M12 16v-3.2a2 2 0 0 1 4 0V16M12 10.5V16"/></> },
];

const steps = [
  { title: "Agree the scope", copy: "Platforms, tone and goals are written down before the first post." },
  { title: "Plan the month", copy: "A content calendar of 20 posts is prepared for the month ahead." },
  { title: "Design and edit", copy: "Posts are designed and Reels are edited in Premiere Pro and After Effects." },
  { title: "Publish and reply", copy: "Content goes live on schedule and comments and DMs are answered." },
  { title: "Report", copy: "A monthly report shows what was published and how it performed." },
];

const faqs = [
  { question: "How much does social media management cost?", answer: "Social media management starts from £450 a month, which includes 20 posts a month. The exact scope is agreed in writing before work starts." },
  { question: "Which platforms do you manage?", answer: "Instagram, Facebook and LinkedIn." },
  { question: "Do you make video content?", answer: "Yes. Reels and short videos are edited in Adobe Premiere Pro and After Effects as part of the service." },
  { question: "Do you reply to comments and messages?", answer: "Yes. Replying to comments and DMs is included." },
  { question: "Is paid advertising included?", answer: "No. Social media management covers your organic content. Paid Facebook and Instagram campaigns are a separate service, Meta Ads management, from £350 a month plus ad spend." },
];

export default function SocialMediaManagementPage() {
  return <>
    <JsonLd data={serviceSchema({ name: "Social Media Management London", description, pathname: "/services/social-media-management", serviceType: "Social Media Management" })}/>
    <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Social Media Management", href: "/services/social-media-management" }]}/>
    <div className={pricing.shell}>
      <PageHero eyebrow="Social media management · London" title="Social Media Management London." accent="Content that keeps your business visible." intro="Instagram, Facebook and LinkedIn managed for you: 20 posts a month, Reels, replies to comments and DMs, and a monthly report. From £450 a month."/>
      <div className="container">
        <nav className={pricing.jump} aria-label="Page sections">
          <Link href="/contact?service=social">Discuss social media management</Link>
          <a href="#included">What is included</a>
          <a href="#how">How it works</a>
          <a href="#questions">Questions</a>
        </nav>
      </div>

      <section className="section" aria-labelledby="social-included">
        <div className={`container ${pricing.group}`} id="included">
          <SectionHeading id="social-included" kicker="From £450 a month" title="What is included." intro="One monthly service covering content, video, community and reporting."/>
          <PricingPlans plans={included}/>
          <ul className={pricing.facts}>{platforms.map(platform => <li key={platform.title}><span className={pricing.factIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">{platform.icon}</svg></span><span><strong>{platform.title}</strong>{platform.copy}</span></li>)}</ul>
        </div>
      </section>

      <section className="section" aria-labelledby="social-how">
        <div className={`container ${pricing.group}`} id="how">
          <SectionHeading id="social-how" kicker="Process" title="How it works."/>
          <div className={industry.challengeGrid}>{steps.map((step, index) => <article className={industry.challenge} key={step.title}><span className={industry.number}>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div>
          <p className={pricing.note}>Want paid reach as well? See <Link href="/services/meta-ads">Meta Ads management</Link>, or compare every package on the <Link href="/pricing">pricing page</Link>.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="social-questions">
        <div className={`container ${pricing.group}`} id="questions">
          <SectionHeading id="social-questions" kicker="Before we begin" title="Social media management questions."/>
          <div className={industry.faq}>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
    </div>

    <section className="section" aria-labelledby="social-cta">
      <div className={`container ${industry.cta}`}>
        <div>
          <p className="eyebrow">Get a written quote</p>
          <h2 id="social-cta">Tell us about your business and the platforms you use.</h2>
          <p>You receive the scope and price in writing before anything is published.</p>
        </div>
        <Link href="/contact?service=social" className="button button-primary">Discuss social media management <ArrowIcon/></Link>
      </div>
    </section>
  </>;
}
