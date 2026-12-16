"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/Icons";
import s from "./LeadReport.module.css";

const labels=["Ad spend (£)","Enquiries","Qualified","Quotes sent","Jobs won"];
const sample=["1200","40","16","8","3"];
const pounds=new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",maximumFractionDigits:2});
export function LeadReport({meta=false}:{meta?:boolean}){
  const [values,setValues]=useState(sample);
  const counts=values.map(Number);
  const [cost,total,qualified,quoted,won]=counts;
  const invalid=values.some((raw,i)=>raw==="" || !Number.isFinite(counts[i]) || counts[i]<0 || counts[i]>100000000 || (i>0&&!Number.isInteger(counts[i])));
  const mismatch=counts.some((n,i)=>i>=2 && n>counts[i-1]);
  const error=invalid?"Use a positive spend or zero and whole numbers for lead counts.":mismatch?"Each stage can only contain people who reached the previous one.":"";
  const rate=(n:number)=>n>0&&!error?pounds.format(cost/n):"—";
  return <section className={s.band} id="lead-report" aria-labelledby="report-heading">
    <div className={"container "+s.grid}>
      <div className={s.intro}>
        <p className={s.label}>Interactive report · Example figures</p>
        <h2 id="report-heading">What did a qualified enquiry cost?</h2>
        <p>{meta?"If a form lead looks cheap, check how many people wanted a quote and could actually be served. Count each person once, even if they also sent a WhatsApp message.":"Count saved enquiries and genuine phone conversations once. A tap on a telephone number doesn’t tell you whether anyone answered."}</p>
        <p>Use one group of enquiries for all stages. Change the example figures to see the cost of a quote or a signed job. Only media spend is included. These numbers stay on your device.</p>
        <Link href={meta?"/insights/google-ads-vs-meta-ads-uk":"/insights/google-ads-management-cost-uk"}>{meta?"Compare Meta and Google Ads":"How to budget for Google Ads"} <ArrowIcon size={17}/></Link>
      </div>
      <div className={s.sheet}>
        <div className={s.row}><strong>Sample monthly report</strong><button type="button" onClick={()=>setValues(sample)}>Reset example</button></div>
        <div className={s.fields}>{labels.map((label,i)=><label key={label}>{label}
          <input type="number" inputMode={i?"numeric":"decimal"} min="0" max="100000000" step={i?1:0.01} value={values[i]} onChange={e=>setValues(values.map((v,j)=>j===i?e.currentTarget.value:v))}/>
        </label>)}</div>
        <div aria-live="polite" aria-atomic="true">
          {error?<p className={s.warning}>{error}</p>:<dl>{[total,qualified,quoted,won].map((n,i)=><div key={i}>
            <dt>{["Per enquiry","Per qualified lead","Per quote","Per job won"][i]}</dt><dd>{rate(n)}</dd>
          </div>)}</dl>}
        </div>
        <p className={s.foot}>Illustration only. A dash means there’s no result at that stage yet. Agency fees and production costs are separate.</p>
      </div>
    </div>
  </section>;
}
