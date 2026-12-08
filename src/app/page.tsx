import { HomeHero, HomeWork, HomeJourney, HomeSectors, HomeFounder, HomeFAQ, HomeCTA } from "@/components/home/HomeSections";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Digital Marketing Agency London | WD Marketing","Founder-led digital marketing agency in London: web design, SEO, Google Ads and Meta Ads, connected to conversion tracking so every enquiry has a source.","/");
export default function Home(){return <div data-home-page><HomeHero/><HomeWork/><HomeJourney/><HomeSectors/><HomeFounder/><HomeFAQ/><HomeCTA/></div>;}
