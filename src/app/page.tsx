import { SignatureHero, SignatureWork, SignatureServices, SignatureClose } from "@/components/home/Signature";
import { HomeJourney, HomeSectors, HomeFounder, HomeFAQ } from "@/components/home/HomeSections";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Digital Marketing Agency London | WD Marketing","Founder-led digital marketing agency in London: web design, SEO, Google Ads and Meta Ads, connected to conversion tracking so every enquiry has a source.","/");
export default function Home(){return <div data-home-page><SignatureHero/><SignatureWork/><SignatureServices/><HomeJourney/><HomeSectors/><HomeFounder/><HomeFAQ/><SignatureClose/></div>;}
