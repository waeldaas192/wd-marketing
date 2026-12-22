"use client";

import { useState } from "react";
import { budget, gbp, pence, type Quote } from "./budget";
import styles from "./cost.module.css";

type Example = { name: string; monthly: boolean; price: string; scope: string };
const fields = [
  ["setup", "Build and setup · once"],
  ["monthly", "Plan or support · monthly"],
  ["hosting", "Separate hosting · monthly"],
  ["annual", "Domain and licences · annually"],
] as const;

function preset(plan?: Example): Quote {
  return { setup: plan && !plan.monthly ? plan.price : "0",
    monthly: plan?.monthly ? plan.price : "0", hosting: "0", annual: "0" };
}

function Editor({ side, examples, quote, update }: {
  side: string; examples: Example[]; quote: Quote & {plan: number};
  update: (next: Quote & {plan: number}) => void;
}) {
  const selected = examples[quote.plan];
  return <fieldset className={styles.panel}>
    <legend>Quote {side}</legend>
    <label className={styles.label}>
      Starting point
      <select value={quote.plan} onChange={e => {
        const plan = Number(e.target.value);
        update({...quote, plan, setup: preset(examples[plan]).setup, monthly: preset(examples[plan]).monthly});
      }}>
        <option value={-1}>My own quote</option>
        {examples.map((ex,i) => <option key={ex.name} value={i}>WD · {ex.name}</option>)}
      </select>
    </label>
    <p className={styles.scope}>{selected?.scope ?? "Use the build fee and monthly support cost from your proposal."}</p>
    {fields.map(([key,label]) => {
      const id = side + "-" + key;
      const invalid = pence(quote[key]) === null;
      return <div key={key} className={styles.entry}>
        <label htmlFor={id}>{label}</label>
        <div><span aria-hidden="true">£</span>
          <input id={id} inputMode="decimal" autoComplete="off" value={quote[key]}
            aria-invalid={invalid} aria-describedby={invalid ? id + "-error" : undefined}
            onChange={event => update({...quote,[key]:event.target.value,
              plan: key === "setup" || key === "monthly" ? -1 : quote.plan})}/>
        </div>
        {invalid && <small id={id+"-error"}>Enter £0 to £9,999,999.99 with up to two decimal places.</small>}
      </div>;
    })}
  </fieldset>;
}

export function Comparison({examples}: {examples: Example[]}) {
  const start = (plan: number) => ({plan, ...preset(examples[plan])});
  const [left,setLeft] = useState(() => start(0));
  const [right,setRight] = useState(() => start(1));
  const [years,setYears] = useState(1);
  const a = budget(left,years), b = budget(right,years);
  const term = years === 1 ? "1 year" : years + " years";
  const difference = a && b ? Math.abs(a.total-b.total) : 0;
  const message = !a || !b ? "Check the highlighted amounts to see the comparison."
    : !difference ? "Both quotes cost the same over " + term + "."
    : "Quote " + (a.total < b.total ? "A" : "B") + " costs " + gbp(difference) + " less over " + term + ".";
  return <section aria-label="Website quote comparison">
    <div className={styles.tools}>
      <label>Compare over
        <select value={years} onChange={e=>setYears(Number(e.target.value))}>
          <option value={1}>1 year</option><option value={2}>2 years</option><option value={3}>3 years</option>
        </select>
      </label>
      <button type="button" onClick={()=>{setLeft(start(0));setRight(start(1));setYears(1)}}>Reset examples</button>
    </div>
    <p className={styles.note}>WD examples use our published starting prices. Hosting is separate on both monthly plans. Check hosting on a one-off quote too. Zero means no separate cost entered. Changing the starting point replaces the build and support fees only.</p>
    <div className={styles.cards}>
      <Editor side="A" examples={examples} quote={left} update={setLeft}/>
      <Editor side="B" examples={examples} quote={right} update={setRight}/>
    </div>
    <div className={styles.results}>
      <h2 aria-live="polite" aria-atomic="true" data-comparison="difference">{message}</h2>
      <table>
        <caption>Cost breakdown in pounds</caption>
        <thead><tr><th scope="col">Period</th><th scope="col">Quote A</th><th scope="col">Quote B</th></tr></thead>
        <tbody>{([["First year","first"],["Each year after","recurring"],[term + " total","total"]] as const).map(([label,key])=>
          <tr key={key}><th scope="row">{label}</th>{[a,b].map((v,i)=>
            <td key={i} data-cost={key}>{v ? gbp(v[key]) : "—"}</td>)}</tr>
        )}</tbody>
      </table>
      <p>Compare the work included before choosing. The lower figure may leave out updates or support you need.</p>
    </div>
    <noscript>Enable JavaScript to change the figures. The table shows the first two WD examples for one year.</noscript>
  </section>;
}
