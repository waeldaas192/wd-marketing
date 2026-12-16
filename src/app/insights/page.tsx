import { PageHero } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CollectionIndex } from "@/components/ui/CollectionIndex";
import { insights } from "@/data/insights";
import { resolveMedia } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("SEO & Digital Marketing Insights","Practical guides on SEO, paid acquisition, conversion, analytics and growth systems from WD Marketing.","/insights");
export default function InsightsPage(){return <><Breadcrumbs items={[{label:"Insights",href:"/insights"}]}/><PageHero eyebrow="Insights" title="Before you spend" accent="on a website or ads." intro="Compare website quotes, choose a platform and work out what it costs to win a customer. Practical guides for UK businesses."/><section className="section"><div className="container"><CollectionIndex label="insights" items={insights.map(item=>({title:item.title,href:`/insights/${item.slug}`,summary:item.summary,category:item.category,asset:resolveMedia({src:item.image,alt:item.imageAlt,width:1600,height:1000})}))}/></div></section></>;}
