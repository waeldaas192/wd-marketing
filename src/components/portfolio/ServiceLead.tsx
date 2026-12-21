import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Icons";
import { StudioViewer } from "./StudioViewer";
import ui from "./ServiceLead.module.css";

export function ServiceLead({shop=false}:{shop?:boolean}) {
  return <section className={ui.hero} aria-labelledby="design-title">
    <div className={"container "+ui.grid}>
      <div className={ui.copy}>
        <p className={ui.kicker}>{shop?"Online shops  /  UK":"Web design agency  /  West London"}</p>
        <h1 id="design-title">{shop?<>Ecommerce web design <em>for UK shops.</em></>:<>Web design for <em>London businesses.</em></>}</h1>
        <p className={ui.intro}>{shop?"Help customers find the right product, check the details and buy with confidence. I design new shops and rebuild existing catalogues around the way people choose.":"I’m Wael, founder of WD Marketing. I build WordPress and custom websites for small businesses and trades, so customers can see a job like theirs and ask you for a quote."}</p>
        <div className={ui.ctas} data-cta-position="hero">
          <Link className={ui.primary} href={shop?"/contact?service=ecommerce":"/contact?service=website"}>{shop?"Plan my online shop":"Get my website quote"} <ArrowIcon/></Link>
          <a className={ui.jump} href={shop?"#shop-example":"#web-work"}>{shop?"Explore the shop":"See the projects"} <ArrowIcon direction="up-right" size={16}/></a>
        </div>
        <p className={ui.note}>{shop?<>Quoted to your catalogue and checkout needs. <a href="#shop-scope">What affects the price?</a></>:<>Up to five pages from <b>£350</b> once or <b>£40</b> a month. <a href="#web-pricing">Compare plans</a></>}</p>
      </div>
      <StudioViewer slug={shop?"exp-auto-parts":"stone-pro-worktops"} rotate={!shop} priority/>
    </div>
  </section>;
}
