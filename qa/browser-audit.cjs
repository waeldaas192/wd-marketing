/* Production-browser regression audit. No user data and no external form delivery. */
const fs = require('node:fs');
const path = require('node:path');
const tools = process.env.QA_NODE_MODULES;
const { chromium } = require(tools ? path.join(tools, 'playwright') : 'playwright');
const AxeBuilder = require(tools ? path.join(tools, '@axe-core/playwright') : '@axe-core/playwright').default;
const base = process.env.QA_BASE_URL || 'http://localhost:3000';
const out = path.resolve('qa-results');
fs.mkdirSync(out, { recursive: true });
const report = { generatedAt: new Date().toISOString(), viewports: [], accessibility: [], routes: [], interactions: [], focusTrace: [], failures: [], notes: ['Automated checks are not complete WCAG conformance.', 'Root-text enlargement is not browser zoom.', 'Viewport emulation is not testing on physical phones.', 'Below-fold images are explicitly requested for complete screenshot/asset checks; production lazy loading is unchanged.', 'No Lighthouse or field Core Web Vitals score is claimed.'] };
const check = (condition, message) => { if (!condition) report.failures.push(message); };
async function checkSign(control, expanded, label) {
  const bars = await control.locator('.wd-disclosure-mark').evaluate(el => {
    const bar = side => getComputedStyle(el, side);
    return { horizontal: bar('::before').content !== 'none' && bar('::before').opacity === '1',
      vertical: bar('::after').content !== 'none' && bar('::after').opacity === '1' };
  });
  check(bars.horizontal && bars.vertical === !expanded, label + ' should display ' + (expanded ? 'minus' : 'plus'));
}
// The last footer control must scroll clear of whatever is fixed to the bottom edge.
async function footerClear(page, fixed, label) {
  await page.evaluate(() => window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
  const last = await page.locator('footer button:visible, footer a:visible').evaluateAll(els => Math.max(...els.map(el => el.getBoundingClientRect().bottom)));
  const top = (await fixed.boundingBox()).y;
  check(last <= top + 1, label+' covers footer controls ('+Math.round(last)+' > '+Math.round(top)+')');
  await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
}
async function checkMobileActions(browser) {
  for (const [width,height] of [[320,568],[390,844],[760,900],[761,900],[1440,900]]) {
    const context = await browser.newContext({viewport:{width,height},reducedMotion:'reduce'});
    const test = await context.newPage();
    try {
      test.on('pageerror', error => report.failures.push('Contact bar error: '+error.message));
      await test.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
      await ready(test,'/');
      await test.getByRole('button',{name:'Reject analytics',exact:true}).click();
      const bar = test.locator('[data-mobile-actions]');
      for (const route of ['/','/pricing']) {
        await ready(test,route);
        if (width>760) { check(!await bar.isVisible(), 'Contact bar must be phone-only at '+width+route); continue; }
        await bar.waitFor({state:'visible'});
        const links = await bar.getByRole('link').evaluateAll(els=>els.map(el=>[el.getAttribute('href'),el.getBoundingClientRect().height]));
        check(JSON.stringify(links.map(x=>x[0]))==='["tel:+447380933809","/contact"]' && links.every(x=>x[1]>=44), 'Contact bar links at '+width+route);
        await footerClear(test, bar, 'Contact bar at '+width+route);
      }
      if (width===390) {
        await axe(test,'contact-bar-390');
        await test.getByRole('button',{name:'Open menu',exact:true}).click();
        await test.locator('#mobile-navigation').waitFor({state:'visible'});
        check(!await bar.isVisible(),'Contact bar must hide behind the open menu');
        await test.keyboard.press('Escape');
        await bar.waitFor({state:'visible'});
        await bar.getByRole('link',{name:'Get a quote'}).click();
        await test.waitForURL('**/contact');
        await ready(test,'/services/conversion-rate-optimisation');
        await bar.getByRole('link',{name:'Get a quote'}).click();
        await test.waitForURL('**/contact?service=cro', {timeout:8000});
        await test.getByText('Conversion optimisation',{exact:true}).filter({visible:true}).first().waitFor();
        await test.locator('#project-message').fill('More requests for surveys in London');
        await test.getByRole('button',{name:'Continue to contact details'}).click();
        await test.getByLabel('Page to review',{exact:false}).waitFor();
        const send = test.getByRole('button',{name:'Review my website enquiries',exact:true});
        for (const phoneWidth of [320,375,390,430]) {
          await test.setViewportSize({width:phoneWidth,height});
          await send.scrollIntoViewIfNeeded();
          const fit = await send.evaluate(el => {
            const label = el.querySelector('span');
            const bounds = label.getBoundingClientRect();
            const box = el.getBoundingClientRect();
            return document.documentElement.scrollWidth <= innerWidth + 1
              && bounds.left >= box.left && bounds.right <= box.right
              && bounds.height <= 2 * parseFloat(getComputedStyle(label).lineHeight) + 1
              && label.scrollWidth <= label.clientWidth + 1;
          });
          check(fit,'CRO submit label and effects must fit at '+phoneWidth);
          if (phoneWidth === 390) await test.screenshot({path:path.join(out,'cro-contact-actions-390.png')});
        }
        await test.setViewportSize({width,height});
        await test.getByRole('button',{name:'Back',exact:true}).click();
        check(await test.locator('#project-message').inputValue()==='More requests for surveys in London','CRO brief survives a step back');
        const technicalBrief = '/contact?service=technical-seo';
        for (const slug of ['technical-seo-audit-checklist-london','canonical-tags-duplicate-urls','why-google-is-not-indexing-my-website','core-web-vitals-website-speed-seo']) {
          await ready(test, '/insights/'+slug);
          check(await test.locator('main .related-navigation a').last().getAttribute('href')===technicalBrief,slug+': technical brief');
          check(await bar.getByRole('link',{name:'Get a quote'}).getAttribute('href')===technicalBrief,slug+': mobile technical brief');
        }
        await ready(test,'/services/technical-seo-london');
        await bar.getByRole('link',{name:'Get a quote'}).click();
        await test.waitForURL('**'+technicalBrief,{timeout:8000});
        const issue = test.getByRole('textbox',{name:'What changed on your website, and when did you notice it?'});
        await issue.fill('The repair page disappeared after our redesign.');
        await test.getByRole('button',{name:'Continue to contact details'}).click();
        await test.getByLabel('Affected page or website',{exact:false}).waitFor();
        const review = test.getByRole('button',{name:'Request my technical review',exact:true});
        for (const phoneWidth of [320,390]) {
          await test.setViewportSize({width:phoneWidth,height});
          await review.scrollIntoViewIfNeeded();
          check(await review.evaluate(el=>document.documentElement.scrollWidth<=innerWidth+1 && el.getBoundingClientRect().right<=innerWidth), 'Technical review form fits '+phoneWidth);
        }
        await test.getByRole('button',{name:'Back',exact:true}).click();
        check((await issue.inputValue()).includes('repair page'),'Technical SEO brief survives Back');
        await ready(test,'/services/local-seo-london');
        const localQuote=bar.getByRole('link',{name:'Get a quote'});
        check(await localQuote.getAttribute('href')==='/contact?service=local-seo','Local SEO bar must select the Maps brief');
        await localQuote.click();
        await test.waitForURL('**/contact?service=local-seo',{timeout:8000});
        const area=test.getByRole('textbox',{name:'Which service and area should customers find you for on Google Maps?'});
        await area.fill('Roof repairs in Ealing.');
        await test.getByRole('button',{name:'Continue to contact details'}).click();
        await test.getByLabel('Website or Google Maps link',{exact:false}).waitFor();
        await test.getByRole('button',{name:'Request my local SEO review',exact:true}).waitFor();
        await test.getByRole('button',{name:'Back',exact:true}).click();
        check(await area.inputValue()==='Roof repairs in Ealing.','Local SEO brief survives Back');
        for (const route of ['/services/seo','/insights/seo-that-generates-leads']) {
          await ready(test,route);
          const quote = bar.getByRole('link',{name:'Get a quote'});
          check(await quote.getAttribute('href')==='/contact?service=seo',route+': phone opens the SEO brief');
          await quote.click();
          await test.waitForURL('**/contact?service=seo',{timeout:8000});
          const priority = test.getByRole('textbox',{name:'Which services and areas would you like to be found for?'});
          await priority.waitFor();
          if (route === '/services/seo') {
            await priority.fill('Kitchen installations in Ealing.');
            await test.getByRole('button',{name:'Continue to contact details'}).click();
            await test.getByLabel('Website or service page',{exact:false}).waitFor();
            await test.getByRole('button',{name:'Back',exact:true}).click();
            check(await priority.inputValue()==='Kitchen installations in Ealing.','General SEO brief survives Back');
          }
        }
        const enquiries = [
          ['/services/web-conversion','website','Business website'],
          ['/services/ecommerce-web-design','ecommerce','Online shop'],
          ['/services/paid-acquisition','google-ads','Google Ads'],
          ['/services/meta-ads','meta-ads','Facebook & Instagram Ads'],
          ['/services/social-media-management','social','Social media management'],
          ['/services/growth-infrastructure','crm','Tracking, CRM & automation'],
          ['/insights/website-cost-uk','website','Business website'],
          ['/insights/wordpress-vs-custom-coded-websites','website','Business website'],
          ['/insights/google-ads-management-cost-uk','google-ads','Google Ads'],
          ['/insights/ecommerce-website-cost-uk','ecommerce','Online shop'],
          ['/insights/google-ads-vs-meta-ads-uk','help','Help me choose'],
          ['/industries/flooring-stone-restoration','local-seo','Local SEO'],
          ['/website-cost-calculator','website','Business website'],
        ];
        for (const [route, service, label] of enquiries) {
          await ready(test,route);
          const href = '/contact?service='+service;
          const quote = bar.getByRole('link',{name:'Get a quote'});
          check(await quote.getAttribute('href')===href,route+': mobile service');
          check(await test.locator('main a[href="'+href+'"]').count()>0,route+': matching content link');
          await quote.click();
          await test.waitForURL('**'+href,{timeout:8000});
          await test.locator('form fieldset').getByText(label,{exact:true}).filter({visible:true}).first().waitFor({timeout:8000});
          await test.getByRole('button',{name:'Change',exact:true}).click();
          await test.locator('form select[aria-label="Other services"]').waitFor({state:'visible',timeout:5000});
        }
        report.interactions.push('Mobile brief selection and change on '+enquiries.length+' service, buying guide, sector and calculator routes');
      }
      await ready(test,'/contact');
      check(await bar.count()===0,'Contact bar must be absent on the enquiry form at '+width);
    } finally { await context.close(); }
  }
  report.interactions.push('Phone contact bar: destinations, breakpoint, footer clearance, menu, cookie and enquiry-page hiding');
}
async function cookieChecks(page, width) {
  const dialog = page.locator('dialog[open][aria-labelledby="cookie-dialog-title"]');
  const button = name => dialog.getByRole('button',{name, exact:true});
  const choice = () => page.evaluate(() => JSON.parse(localStorage.getItem('wd_cookie_consent'))?.analytics);
  await dialog.waitFor({state:'visible'});
  const noOverflow = () => dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().width <= innerWidth);
  check(await noOverflow(), 'Cookie dialog overflow at '+width);
  const bar = await dialog.evaluate(el => {
    const box = el.getBoundingClientRect();
    return { modal:el.matches(':modal'), focus:el.contains(document.activeElement), bottom:Math.round(innerHeight-box.bottom), share:box.height/innerHeight,
      scroll:getComputedStyle(document.documentElement).overflowY, blur:getComputedStyle(el,'::backdrop').backdropFilter };
  });
  check(!bar.modal && !bar.focus && bar.scroll!=='hidden', 'First-visit cookie bar must leave the page usable and not take focus at '+width);
  check(bar.bottom===0 && bar.share<=.32, 'Cookie bar must stay small at the bottom edge at '+width+' ('+JSON.stringify(bar)+')');
  check(!await page.locator('[data-mobile-actions]').isVisible(), 'Contact bar must wait for the cookie choice at '+width);
  await page.keyboard.press('Escape');
  check(await dialog.isVisible() && await choice()===undefined, 'Escape must not record a cookie choice');
  await footerClear(page, dialog, 'Cookie bar at '+width);
  const a = await button('Accept analytics').boundingBox(), b = await button('Reject analytics').boundingBox();
  check(Math.abs(a.width-b.width)<1 && a.height===b.height && a.height>=44, 'Unequal cookie controls at '+width);
  check(await choice()===undefined && await page.locator('#wd-gtm').count()===0, 'Unexpected pre-consent tracking or saved choice');
  const preview = await page.screenshot({path:path.join(out,'cookie-choices-'+width+'.jpg'),type:'jpeg',quality:84});
  // Supply small, directly reviewable snapshots of this isolated first-visit fixture for the change review.
  if (process.env.GITHUB_HEAD_REF?.startsWith('review/wd-cookie-')) {
    for (const part of preview.toString('base64').match(/.{1,6000}/g)) console.log('CookieJPEG-'+width+' '+part);
  }
  await axe(page,'cookie-choices-'+width);
  await button('Customise').click();
  const toggle = dialog.getByRole('checkbox',{name:'Analytics', exact:true});
  check(!await toggle.isChecked(), 'Optional analytics must start off');
  check(await dialog.evaluate(el => el.matches(':modal') && el.contains(document.activeElement) && ['none',''].includes(getComputedStyle(el,'::backdrop').backdropFilter)), 'Cookie settings must be modal, contain focus and not blur the page');
  await axe(page,'cookie-settings-'+width);
  await toggle.check();
  await page.keyboard.press('Escape');
  await button('Customise').waitFor();
  check(await button('Customise').evaluate(el=>el===document.activeElement), 'Closing settings must return focus to Customise');
  check(await choice()===undefined && await page.locator('#wd-gtm').count()===0,'Closing preferences must not grant consent');
  if (width===390) {
    await page.setViewportSize({width:320,height:568});
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    check(await noOverflow(), 'Cookie choices overflow with enlarged text');
    await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
    await page.setViewportSize({width,height:900});
  }
  await button('Reject analytics').press('Enter');
  await dialog.waitFor({state:'hidden'});
  check(await choice()===false && await page.locator('#wd-gtm').count()===0,'Reject must keep analytics off');
  await ready(page);
  check(!await dialog.isVisible() && await page.locator('#wd-gtm').count()===0, 'Reject must persist after reload');
  report.interactions.push('Cookie choices, settings, keyboard, rejection and reload at '+width);
}
async function checkWithdrawal(browser) {
  const test = await browser.newPage({viewport:{width:375,height:740},reducedMotion:'reduce'});
  try {
    test.on('pageerror', error => report.failures.push('Cookie interaction error: '+error.message));
    // No analytics provider or external delivery during consent tests.
    await test.route('**/*', route => new URL(route.request().url()).origin === new URL(base).origin ? route.continue() : route.abort());
    await ready(test,'/cookies');
    check(!await test.locator('dialog[open]').count(), 'Cookie policy must be readable without a decision');
    await ready(test,'/website-cost-calculator');
    const dialog = test.locator('dialog[open][aria-labelledby="cookie-dialog-title"]');
    await dialog.getByRole('button',{name:'Accept analytics'}).click();
    await dialog.waitFor({state:'hidden'});
    check(await test.evaluate(()=>JSON.parse(localStorage.getItem('wd_cookie_consent')).analytics===true), 'Accept was not saved');
    await ready(test,'/contact');
    const settings = test.locator('footer').getByRole('button',{name:'Cookie settings'});
    await settings.click();
    check(await dialog.getByRole('checkbox').isChecked(), 'Preferences should show the saved decision');
    await test.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
    check(await settings.evaluate(el=>el===document.activeElement), 'Cookie settings did not restore focus');
    await settings.click();
    await dialog.getByRole('button',{name:'Reject analytics'}).click();
    await dialog.waitFor({state:'hidden'});
    check(await test.evaluate(()=>JSON.parse(localStorage.getItem('wd_cookie_consent')).analytics===false), 'Analytics withdrawal was not saved');
    await ready(test,'/website-cost-calculator');
    check(await test.locator('#wd-gtm').count()===0 && !await dialog.isVisible(),'Withdrawal must persist on navigation');
    report.interactions.push('Cookie policy, affirmative choice, saved consent, focus return and withdrawal');
  } finally { await test.close(); }
}
async function checkDisclosures(page, width) {
  const first = page.locator('#sg-trigger0'), second = page.locator('#sg-trigger1');
  const panel = page.locator('#sg-panel1');
  await checkSign(first, true, 'First service');
  await checkSign(second, false, 'Second service');
  await second.click();
  check(await first.getAttribute('aria-expanded') === 'false' && await second.getAttribute('aria-expanded') === 'true', 'Services must keep one entry open at a time');
  check(await panel.evaluate(el => !el.inert && el.getBoundingClientRect().height > 0), 'Expanded service content must be available');
  await checkSign(second, true, 'Selected service');
  await page.locator('#services').screenshot({path:path.join(out,'services-open-'+width+'.png')});
  await second.click();
  check(await panel.evaluate(el => el.inert && el.getBoundingClientRect().height < 1), 'Collapsed service links must be out of reach');
  await checkSign(second, false, 'Closed service');
  await first.click();
  for (const selector of ['#faq details', 'footer details.wd-disclosure']) {
    if (selector.startsWith('footer')) {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const bounds = await page.evaluate(() => {
        const banner = document.querySelector('dialog[open][aria-labelledby="cookie-dialog-title"]');
        return { footer:document.querySelector('footer').getBoundingClientRect().bottom,
          limit:banner ? banner.getBoundingClientRect().top : window.innerHeight };
      });
      check(bounds.footer <= bounds.limit + 1, 'Cookie choices overlap the end of the footer at '+width+'px');
    }
    const row = page.locator(selector).last(), summary = row.locator('summary');
    const before = await row.evaluate(el => el.open);
    await summary.click();
    check(await row.evaluate(el => el.open) !== before, selector + ' did not toggle');
    await checkSign(summary, !before, selector);
    await summary.click();
    await checkSign(summary, before, selector);
  }
  await page.locator('footer').screenshot({path:path.join(out,'footer-'+width+'.png')});
  report.interactions.push('Service content and plus/minus controls in services, FAQ and footer at '+width+'px');
}
async function checkProjectFlow(page, width) {
  const portfolio = page.locator('#work');
  const filters = portfolio.getByRole('group',{name:'Filter projects'});
  const filter = filters.getByRole('button',{name:'Systems',exact:true});
  await filter.evaluate(el=>el.scrollIntoView({block:'center'}));
  await filter.click();
  const project = portfolio.locator('.sg-card');
  check(await project.count()===1 && (await project.first().textContent()).includes('Classic Kitchens'), 'Systems filter must show the CRM project');
  await project.first().click();
  const study = portfolio.getByRole('dialog');
  check(await study.isVisible() && (await study.getByRole('heading').textContent()).includes('Classic Kitchens'), 'Project dialog and selected case must match');
  await page.keyboard.press('Escape');
  await study.waitFor({state:'hidden'});
  await filters.getByRole('button',{name:'All work',exact:true}).click();
  check(await project.count()===4, 'All work must restore the four selected projects');

  const start = page.locator('#start-a-project > button');
  await start.evaluate(el=>el.scrollIntoView({block:'center'}));
  await start.click();
  const brief = page.locator('.sg-brief[open]');
  await brief.getByRole('button',{name:'Google Ads',exact:true}).click();
  const destination = await brief.getByRole('link',{name:'Continue to the form'}).getAttribute('href');
  check(destination === '/contact?service=google-ads', 'Brief must carry the selected service to the contact form');
  await page.screenshot({path:path.join(out,'brief-'+width+'.png')});
  await brief.getByRole('button',{name:'Close brief'}).click();
  check(await start.evaluate(el=>document.activeElement===el), 'Close brief should restore the trigger focus');
  report.interactions.push('Project filtering, matched dialog, briefing selection and focus return at '+width+'px');
}
async function heroClearance(page, width) {
  // Reproduce the ribbon's scroll displacement even on CI machines without WebGL.
  const result = await page.evaluate(() => {
    const hero = document.querySelector('.sg-hero');
    const link = hero.querySelector('.sg-heroActions');
    const controls = hero.querySelector('.sg-controls');
    const previous = hero.style.getPropertyValue('--sg-scroll');
    const gaps = [];
    try {
      for (const progress of [0, .25, .5, .75, 1]) {
        const offset = hero.offsetHeight * progress;
        window.scrollTo({top:offset,behavior:'instant'});
        hero.style.setProperty('--sg-scroll', offset * .08 + 'px');
        const bottom = Math.max(...[link,...link.children].map(el=>el.getBoundingClientRect().bottom));
        gaps.push(controls.getBoundingClientRect().top - bottom);
      }
      return {width:window.innerWidth, min: Math.min(...gaps), max: Math.max(...gaps),
        contained: controls.getBoundingClientRect().bottom <= hero.getBoundingClientRect().bottom};
    } finally {
      hero.style.setProperty('--sg-scroll', previous);
      window.scrollTo({top:0,behavior:'instant'});
    }
  });
  check(result.min >= 23.5 && result.max-result.min <= 1 && result.contained,
    'Hero action and divider must stay separated during scroll '+JSON.stringify(result));
  console.log('Hero divider gap at '+width+'px = '+result.min.toFixed(1)+' to '+result.max.toFixed(1)+'px');
}
async function ready(page, route='/') {
  // Next.js can prefetch links after navigation. Network silence is not UI readiness.
  const response = await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.locator('main h1').waitFor({ state: 'visible' });
  await page.waitForFunction(() => document.documentElement.dataset.uiReady === 'true');
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((_,reject)=>setTimeout(()=>reject(new Error('Font loading timed out')),15000))]));
  const font = await page.evaluate(() => {
    const family = getComputedStyle(document.body).fontFamily.split(',')[0].trim().replace(/["']/g, '');
    const loaded = [...document.fonts].some(face => face.family.replace(/["']/g, '') === family && face.status === 'loaded');
    const wrongHeadings = [...document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')].filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && getComputedStyle(el).fontWeight !== '700').map(el => el.textContent);
    return {family, loaded: loaded && [400,500,700].every(weight => document.fonts.check(`${weight} 16px "${family}"`)), wrongHeadings};
  });
  check(/satoshi/i.test(font.family) && font.loaded, `${route}: Satoshi webfont did not load; a fallback must not pass typography QA`);
  check(font.wrongHeadings.length === 0, `${route}: headings must use weight 700: ${font.wrongHeadings.join(', ')}`);
  return response;
}
async function controlWeight(locator, label) {
  const weights = await locator.evaluateAll(nodes => nodes.filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden').map(el => getComputedStyle(el).fontWeight));
  check(weights.length > 0 && weights.every(weight => weight === '500'), `${label}: visible control text must use weight 500 (observed ${weights.join(', ')})`);
}
async function imagesReady(page, label) {
  // A rapid scroll need not trigger every native lazy image. Explicitly request each
  // one for the full-page asset audit; continue to fail on missing/broken resources.
  await page.evaluate(() => { for (const img of document.images) img.loading = 'eager'; });
  try {
    await page.waitForFunction(() => [...document.images].every(img => img.complete), undefined, { timeout: 30000 });
  } catch (error) {
    const pending = await page.evaluate(() => [...document.images].filter(img=>!img.complete).map(img=>({src:img.currentSrc||img.src,loading:img.loading,width:img.width,height:img.height})));
    report.failures.push(`${label}: image loading did not complete: ${JSON.stringify(pending)}`);
    throw error;
  }
  const broken = await page.evaluate(() => [...document.images].filter(img=>!img.naturalWidth).map(img=>img.currentSrc||img.src));
  check(broken.length === 0, `${label}: broken images ${broken.join(', ')}`);
}
async function layout(page, label, scale=1) {
  const data = await page.evaluate(() => {
    const visible = el => !!el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    const width = document.documentElement.clientWidth;
    const overflow = [...document.querySelectorAll('body *')].filter(el => visible(el) && !el.closest('.site-squares') && !el.closest('[data-hero-stone]') && !el.classList.contains('skip-link')).filter(el => { const r=el.getBoundingClientRect(); return r.width && (r.right > width + 2 || r.left < -2); }).slice(0,15).map(el => ({tag:el.tagName,cls:typeof el.className==='string'?el.className:el.className.baseVal,text:el.textContent.slice(0,80)}));
    const headings = [...document.querySelectorAll('main h1,main h2,main h3')].filter(visible).map(el => { const s=getComputedStyle(el); return {level:el.tagName,display:el.hasAttribute('data-display'),text:el.textContent,fontSize:parseFloat(s.fontSize),fontWeight:s.fontWeight,lineHeight:parseFloat(s.lineHeight),width:el.clientWidth,scrollWidth:el.scrollWidth}; });
    const small = [...document.querySelectorAll('main p,main small,main strong,main li,header button,header a,footer a')].filter(visible).map(el => ({text:el.textContent.slice(0,70),size:parseFloat(getComputedStyle(el).fontSize)})).filter(item => item.size < 11.9);
    const bodyStyle = getComputedStyle(document.body);
    const fontRequests = performance.getEntriesByType('resource').filter(entry => /\.woff2(?:\?|$)/.test(entry.name)).map(entry => entry.name);
    return {width,scrollWidth:document.documentElement.scrollWidth,overflow,headings,small,bodyFont:bodyStyle.fontFamily,bodyWeight:bodyStyle.fontWeight,fontRequests};
  });
  check(data.scrollWidth <= data.width + 2, `${label}: horizontal page overflow`);
  check(data.overflow.length === 0, `${label}: element overflow ${JSON.stringify(data.overflow)}`);
  check(data.small.length === 0, `${label}: labels smaller than 12px`);
  check(/satoshi/i.test(data.bodyFont), `${label}: Satoshi not applied`);
  check(data.bodyWeight === '400', `${label}: body text must use weight 400`);
  check(data.fontRequests.every(url => new URL(url).origin === new URL(base).origin), `${label}: fonts must be served from the website's own origin`);
  for (const h of data.headings) {
    check(h.fontWeight === '700', `${label}: heading must use weight 700: ${h.text}`);
    check(h.scrollWidth <= h.width + 2, `${label}: clipped heading: ${h.text}`);
    // Homepage display headings (data-display) follow the approved expanded-type scale in docs/UI-SYSTEM.md.
    const max = h.display ? (h.level==='H1' ? 144 : 104) : h.level==='H1' ? 72 : h.level==='H2' ? 48 : 36;
    check(h.fontSize <= max*scale + 1, `${label}: oversized ${h.level}: ${h.text}`);
    check(h.lineHeight >= h.fontSize*(h.display ? .92 : 1), `${label}: compressed heading line-height: ${h.text}`);
  }
  return data;
}
async function axe(page,label) {
  const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  const violations = result.violations.map(v => ({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n => ({target:n.target,summary:n.failureSummary}))}));
  if (violations.length) console.log('Accessibility details', label, JSON.stringify(violations));
  report.accessibility.push({label,violations,incomplete:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
  check(violations.length === 0, `${label}: accessibility violations ${violations.map(v=>v.id).join(', ')}`);
}
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({reducedMotion:'reduce'});
  const page = await context.newPage();
  page.on('pageerror', error => report.failures.push(`Browser runtime error: ${error.message}`));
  page.setDefaultTimeout(15000);
  try {
    await checkWithdrawal(browser);
    await checkMobileActions(browser);
    await require('./stone-story.cjs')(browser, {ready, check, out, report});
    await require('./ribbon-scene.cjs')(browser, {ready, check, out, report});
    await require('./inner-motion.cjs')(browser, {ready, check, out, report});
    for (const width of [320,360,375,390,430,640,768,1024,1280,1440,1920]) {
      await page.setViewportSize({width,height:900});
      await ready(page);
      if (width===320) {
        await page.getByRole('button',{name:'Reject analytics',exact:true}).click();
        await page.locator('#cookie-dialog-title').waitFor({state:'hidden'});
      }
      await imagesReady(page,`home-${width}`);
      if (width<=720) await heroClearance(page,width);
      await page.evaluate(async () => { for (let y=0;y<document.body.scrollHeight;y+=700) { window.scrollTo(0,y); await new Promise(r=>setTimeout(r,100)); } window.scrollTo(0,0); });
      report.viewports.push({label:`home-${width}`, ...await layout(page,`home-${width}`)});
      await page.screenshot({path:path.join(out,`home-${width}.png`),fullPage:true});
      if (width === 390 || width === 1440) {
        const measurements = await page.evaluate(() => {
          const box = selector => document.querySelector(selector).getBoundingClientRect();
          const heading = box('.sg-headline');
          const action = box('.sg-heroActions');
          const controls = box('.sg-controls');
          const project = box('.sg-card:first-child');
          const title = box('.sg-card:first-child .sg-meta');
          const view = box('.sg-device');
          const phone = box('.sg-handset');
          return { width:innerWidth, projectTop:Math.round(project.top), clearance:Math.round(controls.top-action.bottom),
            aligned:Math.abs(project.left-controls.left)<2 && Math.abs(heading.left-project.left)<9,
            separate: title.bottom <= view.top || title.right <= view.left,
            contained:phone.right<=project.right && phone.bottom<=project.bottom };
        });
        console.log('Work layout',JSON.stringify(measurements));
        check(measurements.aligned && measurements.separate && measurements.contained, 'Featured project layout at '+width+'px');
        check(measurements.clearance >= 24 && measurements.projectTop < 830, 'Opening composition at '+width+'px');
        // Review the returning visitor's layout separately from the first-visit dialog tests.
        const reviewContext = await browser.newContext({viewport:{width,height:900}, reducedMotion:'reduce'});
        const review = await reviewContext.newPage();
        review.on('pageerror', error => report.failures.push('Cookie preview error: '+error.message));
        try {
          await ready(review);
          await cookieChecks(review,width);
          await imagesReady(review,'work-review-'+width);
          await review.screenshot({path:path.join(out,'studio-'+width+'.jpg'),type:'jpeg',quality:92,fullPage:true});
        } finally {
          await reviewContext.close();
        }
      }
      if (width===390 || width===1440) await axe(page,`home-${width}`);
    }
    for (const width of [709,710,720]) {
      await page.setViewportSize({width,height:900});
      await heroClearance(page,width);
    }
    await page.locator('.sg-hero').screenshot({path:path.join(out,'hero-720.png')});
    report.interactions.push('Mobile hero action and divider at five scroll offsets across nine widths');
    await page.setViewportSize({width:1440,height:1000}); await ready(page); await imagesReady(page,'desktop-sections');
    await controlWeight(page.locator('header nav[aria-label="Primary navigation"] > a[href="/work"]'), 'Desktop navigation');
    await controlWeight(page.getByRole('banner').getByRole('link',{name:'Start a project',exact:true}), 'Desktop primary CTA');
    await page.screenshot({path:path.join(out,'hero-desktop.png')});
    for (const id of ['work','services','process','about']) {
      const el = page.locator(`#${id}`); await el.scrollIntoViewIfNeeded();
      await el.screenshot({path:path.join(out,`${id}-1440.png`)});
    }
    await page.evaluate(() => window.scrollTo(0,0));
    await checkDisclosures(page, 1440);
    await checkProjectFlow(page, 1440);
    await page.evaluate(() => window.scrollTo(0,0));
    const trigger=page.getByRole('button',{name:'Services',exact:true});
    await trigger.focus(); await page.keyboard.press('Enter');
    check(await page.locator('#services-menu').isVisible(), 'Desktop services disclosure did not open');
    await page.keyboard.press('Tab');
    check(await page.locator('#services-menu a').first().evaluate(el=>el===document.activeElement),'Tab from Services must reach its first link before the next top-level item');
    await page.keyboard.press('Shift+Tab');
    check(await trigger.evaluate(el=>el===document.activeElement),'Shift+Tab must return to Services');
    await axe(page,'desktop-mega-open');
    await page.screenshot({path:path.join(out,'desktop-menu.png')});
    await page.keyboard.press('Escape');
    check(!await page.locator('#services-menu').isVisible(),'Escape did not close mega menu');
    check(await trigger.evaluate(el=>el===document.activeElement),'Escape did not restore trigger focus');
    await trigger.focus(); await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(100);
    check(await page.locator('#services-menu').evaluate(el=>el.contains(document.activeElement)),'ArrowDown did not move focus into services');
    await page.locator('#services-menu a').last().focus(); await page.keyboard.press('Tab');
    check(!await page.locator('#services-menu').isVisible(),'Tab leaving the disclosure must close it');
    report.interactions.push('Desktop disclosure: Enter, Tab order, Shift+Tab, ArrowDown, Escape and dismissal');

    const engine = page.locator('[data-growth-engine]');
    const playback = page.getByRole('button',{name:/^(play|pause|resume|replay|stop|playback)\b/i});
    check(await playback.count()===0,'Reduced homepage must have no playback controls');
    check(await engine.getAttribute('data-animate')==='off','System reduction must disable journey motion');
    const stageList = engine.getByRole('list', { name: 'Customer journey stages', exact: true });
    check(await stageList.getByRole('button').count()===5, 'Growth journey must expose five stages');
    for (const name of ['Search','Traffic','Experience','Enquiry','Revenue']) {
      const button=stageList.getByRole('button',{name,exact:true}); await button.click();
      check(await button.getAttribute('aria-pressed')==='true', `Growth stage ${name} not selected`);
      check(await stageList.getByRole('button',{pressed:true}).count()===1,'Growth engine needs one selected stage');
      check(await engine.getByRole('button').count()===5,'Choosing a stage must leave only the five stage buttons');
      check(await engine.getByRole('region',{name,exact:true}).isVisible(),`Growth stage ${name} not described`);
      const link=engine.getByRole('region',{name,exact:true}).getByRole('link');
      check(await link.count()===1,'Only the current description link is exposed to assistive technology');
      check((await link.getAttribute('href')).startsWith('/services/'),`Growth stage ${name} has no service destination`);
    }
    await engine.getByRole('button',{name:'Revenue',exact:true}).focus(); await page.keyboard.press('ArrowRight');
    check(await engine.getByRole('button',{name:'Search',exact:true}).getAttribute('aria-pressed')==='true','Growth arrow-key wrap failed');
    await page.keyboard.press('End');
    check(await engine.getByRole('button',{name:'Revenue',exact:true}).getAttribute('aria-pressed')==='true','Growth End key failed');
    await page.keyboard.press('Home');
    await axe(page,'growth-engine-interactive');
    report.interactions.push('Five manually selectable growth stages, service links, pressed states and arrow/Home/End keys');

    await page.emulateMedia({reducedMotion:'no-preference'});
    // Test the real transition as well as the instant reduced-motion path.
    const animatedRow = page.locator('#sg-trigger2');
    await animatedRow.click();
    await page.waitForFunction(() => {
      const panel = document.getElementById('sg-panel2');
      return !panel.inert && panel.getBoundingClientRect().height > 0 && !panel.getAnimations({subtree:true}).length;
    });
    await checkSign(animatedRow, true, 'Animated service');
    await animatedRow.click();
    await page.waitForFunction(() => document.getElementById('sg-panel2').getBoundingClientRect().height < 1);
    await checkSign(animatedRow, false, 'Animated service after closing');
    report.interactions.push('Service panel opens and closes fully with motion enabled');
    check(await playback.count()===0,'Animated homepage must have no playback controls');
    const journey = page.locator('#journey');
    const scrollJourney = async (progress,index) => {
      const sticky = await journey.evaluate((section,progress)=>{
        const frame = section.firstElementChild;
        const span = section.offsetHeight - frame.offsetHeight;
        scrollTo({top:scrollY+section.getBoundingClientRect().top+span*progress,behavior:'instant'});
        return span>0 && getComputedStyle(frame).position==='sticky';
      },progress);
      check(sticky,'The journey should pin when the five stages fit at 1440×1000');
      await page.waitForFunction(i=>{
        const engine = document.querySelector('[data-growth-engine]');
        return engine.dataset.animate==='on' && Number(engine.dataset.selected)===i;
      },index);
      check(await stageList.getByRole('button').nth(index).getAttribute('aria-pressed')==='true','Journey scroll stage '+index);
    };
    for (const index of [0,1,2,3,4,2]) await scrollJourney((index+.5)/5,index);
    await stageList.getByRole('button',{name:'Revenue',exact:true}).press('Enter');
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    check(await engine.getAttribute('data-selected')==='4','Manual choice must hold at rest');
    await scrollJourney(.52,2);
    await scrollJourney(.1,0);
    check(await playback.count()===0 && await engine.getByRole('button').count()===5,'Journey playback controls appeared after scrolling');
    await page.evaluate(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
    await page.waitForFunction(()=>document.querySelector('[data-growth-engine]').dataset.animate==='off');
    await page.emulateMedia({reducedMotion:'reduce'});
    await engine.scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelector('[data-growth-engine]').dataset.animate==='off');
    check(await page.locator('[data-hero-stone="hero"] [data-vein]').first().evaluate(el=>getComputedStyle(el).animationName==='none'),'Reduced motion ignored');
    await stageList.getByRole('button',{name:'Experience',exact:true}).press('Enter');
    await page.evaluate(()=>scrollBy({top:100,behavior:'instant'}));
    check(await engine.getAttribute('data-selected')==='2','Reduced motion must keep the manual stage after scrolling');
    report.interactions.push('Reversible journey scroll, manual selection, offscreen suspension and reduced motion without playback controls');

    await page.setViewportSize({width:390,height:844}); await ready(page);
    await checkDisclosures(page, 390);
    await checkProjectFlow(page, 390);
    await page.evaluate(() => window.scrollTo(0,0));
    await page.getByRole('button',{name:'Open menu',exact:true}).click();
    const dialog=page.locator('#mobile-navigation');
    await page.waitForFunction(()=>document.querySelector('#mobile-navigation')?.open === true);
    check(await dialog.evaluate(el=>el.open),'Mobile dialog did not open');
    const closeMenu = dialog.getByRole('button',{name:'Close menu',exact:true});
    check(await closeMenu.evaluate(el => getComputedStyle(el).outlineStyle === 'none' && getComputedStyle(el).boxShadow === 'none'), 'Pointer activation left a focus frame on Close');
    await page.screenshot({path:path.join(out,'menu-pointer-390.png')});
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    check(await closeMenu.evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle !== 'none'), 'Keyboard focus must remain visible on Close');
    await controlWeight(page.locator('#mobile-navigation[open] nav[aria-label="Mobile navigation links"] > a[href="/work"]'), 'Mobile navigation');
    for (const key of ['Tab','Shift+Tab']) {
      for(let i=0;i<10;i++) {
        await page.keyboard.press(key);
        const focused=await dialog.evaluate(el=>({inside:el.contains(document.activeElement),tag:document.activeElement.tagName,text:document.activeElement.textContent.slice(0,100)}));
        report.focusTrace.push({key,step:i,...focused});
        check(focused.inside,`Focus escaped the mobile modal (${key} ${i}: ${focused.tag})`);
      }
    }
    await axe(page,'mobile-menu-open'); await page.screenshot({path:path.join(out,'mobile-menu.png')});
    const mobileServices = dialog.locator('summary',{hasText:'Services'});
    await checkSign(mobileServices, false, 'Mobile services');
    await mobileServices.click();
    await checkSign(mobileServices, true, 'Mobile services');
    await controlWeight(page.locator('#mobile-navigation[open] details[open] a[href]'), 'Mobile service navigation');
    await dialog.locator('summary',{hasText:'Industries'}).click();
    const industryHubCount=(fs.readFileSync(path.join(__dirname,'..','src','data','industryLinks.ts'),'utf8').match(/href: "\/industries\//g)||[]).length;
    check(industryHubCount>0 && await dialog.locator('details[open] a[href^="/industries/"]').count()===industryHubCount,`Mobile Industries disclosure must list all ${industryHubCount} industry hubs`);
    await dialog.getByRole('link',{name:'Start a project',exact:false}).focus(); await page.keyboard.press('Tab');
    check(await dialog.getByRole('button',{name:'Close menu',exact:true}).evaluate(el=>el===document.activeElement),'Expanded mobile menu did not wrap from last link to Close');
    await page.keyboard.press('Shift+Tab');
    check(await dialog.getByRole('link',{name:'Start a project',exact:false}).evaluate(el=>el===document.activeElement),'Expanded mobile menu did not wrap backwards');
    await page.keyboard.press('Escape');
    check(!await dialog.evaluate(el=>el.open),'Escape did not close mobile dialog');
    check(await page.evaluate(()=>document.body.style.overflow!=='hidden'),'Body scrolling remained locked');
    check(await page.getByRole('button',{name:'Open menu',exact:true}).evaluate(el=>el===document.activeElement),'Mobile Escape did not restore focus');
    await page.getByRole('button',{name:'Open menu',exact:true}).click();
    await dialog.getByRole('link',{name:'Process',exact:true}).click();
    check(!await dialog.evaluate(el=>el.open),'Same-page anchor did not close mobile menu');
    check(await page.evaluate(()=>document.body.style.overflow!=='hidden'),'Anchor navigation left scrolling locked');
    report.interactions.push('Mobile modal: Tab/Shift+Tab containment, expanded-services boundaries, Escape, scroll unlock and same-page link');

    await page.setViewportSize({width:1280,height:1000}); await ready(page);
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    report.viewports.push({label:'home-text-200',...await layout(page,'home-text-200',2)});
    await page.screenshot({path:path.join(out,'home-text-200.png'),fullPage:true});
    await page.evaluate(()=>document.documentElement.style.fontSize='');
    const xml=await (await context.request.get(base+'/sitemap.xml')).text();
    const routes=[...new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname))];
    check(routes.length>=11,'Sitemap is incomplete');
    await page.setViewportSize({width:1280,height:900});
    for (const route of routes) {
      const response=await ready(page,route);
      check(await playback.count()===0 && !await page.locator('video[controls],audio[controls],main[data-wd-scroll-page]').count(),
        `${route}: reduced motion must keep playback controls and the scroll controller off`);
      const item={route,status:response.status(),title:await page.title(),description:await page.locator('meta[name="description"]').getAttribute('content'),h1:await page.locator('main h1').count(),canonical:await page.locator('link[rel="canonical"]').count()};
      report.routes.push(item); check(item.status===200,`${route}: not HTTP 200`);check(item.title.length>0,`${route}: missing title`);check(!!item.description,`${route}: missing description`);check(item.h1===1,`${route}: needs exactly one main H1`);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),`${route}: desktop overflow`);
    }
    // Exercise the estimator independently from the pricing and enquiry journeys.
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 860 });
      await ready(page, '/website-cost-calculator');
      const totals = page.locator('[data-cost="total"]');
      const expectTotals = async (left, right) => {
        const actual = await totals.allTextContents();
        check(actual.join('|') === [left,right].join('|'), 'Website cost totals at ' + width + ': ' + actual);
      };
      await expectTotals('£350','£480');
      await axe(page, 'website-cost-' + width);
      check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2), 'Website cost overflow at '+width);
      await page.locator('main select').first().selectOption('3');
      await page.locator('#A-hosting').fill('10.25');
      await page.locator('#A-annual').fill('12');
      await expectTotals('£755','£1,440');
      await page.locator('main fieldset select').last().selectOption('2');
      await expectTotals('£755','£4,320');
      await page.locator('#B-setup').fill('-1');
      await expectTotals('£755','—');
      await page.locator('#B-setup').fill('£1,250.50');
      await expectTotals('£755','£5,570.50');
      await page.getByRole('button',{name:'Reset examples'}).press('Enter');
      await expectTotals('£350','£480');
      report.interactions.push('Website quote comparison ' + width);
    }
    for (const route of ['/services/web-conversion','/work','/about','/insights','/contact']) {
      await page.setViewportSize({width:390,height:844}); await ready(page,route);
      if (route==='/contact') await controlWeight(page.locator('[data-project-wizard] button[type="submit"] > span:first-child'), 'Contact form action');
      await axe(page,`route-${route}`);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),`${route}: mobile overflow`);
    }

    for (const [route,stem] of [
      ['/insights/seo-that-generates-leads','seo-leads-guide'],
      ['/insights/landing-page-before-more-ad-spend','landing-page-guide'],
      ['/insights/growth-stack-for-local-services','local-growth-guide'],
      ['/services/conversion-rate-optimisation','cro-service'],
      ['/services/technical-seo-london','technical-seo-service'],
      ['/services/seo','seo-agency'],
      ['/services/web-conversion','web-design'],
      ['/pricing','pricing'],
      ['/industries/stone-worktops','stone-worktops'],
      ['/industries/flooring-stone-restoration','flooring-stone-restoration'],
      ['/industries/trades','trades'],
      ['/industries/construction','construction'],
      ['/industries/roofing','roofing'],
      ['/industries/kitchens-bathrooms','kitchens-bathrooms'],
    ]) {
      for (const [width,label] of [[375,`${stem}-mobile`],[1440,`${stem}-desktop`]]) {
        await page.setViewportSize({width,height:width===375?844:1000});
        await ready(page,route);
        await imagesReady(page,label);
        check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),`${label}: horizontal overflow`);
        if (route.startsWith('/industries/')) {
          const actions = page.locator('main [data-cta-position="hero"]');
          const path = stem === 'flooring-stone-restoration' ? '/contact?service=local-seo'
            : ['stone-worktops','trades','kitchens-bathrooms'].includes(stem) ? '/contact' : '/contact?service=seo';
          check(await actions.locator('a').first().getAttribute('href') === path, label + ': check the brief');
          const project = await actions.locator('a').last().getAttribute('href');
          const example = page.locator('main section[aria-labelledby="' + stem + '-work"] h3 a').first();
          check(await example.getAttribute('href') === project, label + ': featured work mismatch');
          check(await page.locator('main [data-cta-position="closing"] a').getAttribute('href') === path, label + ': closing brief mismatch');
          check(await page.locator('main details').count() === 5, label + ': check sector questions');
          if (stem === 'stone-worktops') {
            const metrics = page.locator('main dl dd');
            check(await metrics.count() === 6 && await metrics.evaluateAll(nodes => nodes.every(el =>
              el.getBoundingClientRect().right <= el.parentElement.getBoundingClientRect().right + 1 &&
              parseFloat(getComputedStyle(el).fontSize) >= 14)), label + ': campaign figures must fit');
          }
          const question = page.locator('main details').first();
          await question.locator('summary').press('Enter');
          check(await question.evaluate(el => el.open), label + ': first question opens by keyboard');
          await question.locator('summary').press('Enter');
          check(!await question.evaluate(el => el.open), label + ': first question closes by keyboard');
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        if (route.startsWith('/insights/')) {
          if (stem === 'local-growth-guide') {
            check(await page.locator('#local-discovery a[href="/services/local-seo-london#local-seo-system"]').count()===1,label+': Maps review guidance');
          }
          if (stem === 'seo-leads-guide') {
            check(await page.locator('main .related-navigation a[href="/contact?service=seo"]').count()===1,label+': general SEO brief');
            check(await page.locator('main a[href="/services/seo#seo-london"]').count()===1,label+': scope of West London review');
          }
          if (stem === 'landing-page-guide') {
            check(await page.locator('main .related-navigation a[href="/contact?service=cro"]').count()===1, label+': direct CRO brief');
          }
          const section = {'seo-leads-guide':'worktop-example','landing-page-guide':'restoration-example','local-growth-guide':'worktop-follow-up'}[stem];
          check(await page.locator('nav.article-toc a[href="#' + section + '"]').count() === 1, label + ': missing example in contents');
          const hrefs = await page.locator('section#' + section + ' a').evaluateAll(els => els.map(el => el.getAttribute('href')));
          for (const prefix of ['/industries/','/work/']) {
            check(hrefs.some(href => href.startsWith(prefix)), label + ': missing related ' + prefix);
          }
        }
        if (stem === 'seo-agency') {
          for (const position of ['hero','service','closing']) {
            check(await page.locator('main a[data-cta-position="'+position+'"][href="/contact?service=seo"]').count()===1,label+': '+position+' SEO enquiry');
          }
          const sections = await page.locator('main nav[aria-label="On this page"] a').evaluateAll(links => links.map(a=>({
            row:Math.round(a.getBoundingClientRect().top),target:document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top ?? -1
          })));
          check(sections.length===5 && sections.every((s,i)=>s.target>=0 && (!i || s.target>sections[i-1].target)),label+': section order');
          if(width===1440) check(new Set(sections.map(s=>s.row)).size===1,label+': keep desktop navigation together');
          check(await page.locator('#seo-work article').first().locator('a[href="/work/stone-pro-worktops"]').count()===1,label+': Hayes case study first');
          check(await page.locator('#seo-work article img').count()===4,label+': all four project screenshots');
          const details=page.locator('#seo-faq details').first();
          for (const open of [true,false]) {
            await details.locator('summary').press('Enter');
            check(await details.evaluate(el=>el.open)===open,label+': keyboard question toggle');
          }
          await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
          await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
          await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='dark');
          await axe(page,label+'-dark');
          await page.locator('#seo-london').screenshot({path:path.join(out,label+'-west-london-dark.png')});
          await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
          await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='light');
          await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
        }
        if (stem === 'technical-seo-service') {
          for (const position of ['hero','closing']) {
            check(await page.locator('main a[data-cta-position="'+position+'"][href="/contact?service=technical-seo"]').count()===1, label+': '+position+' review');
          }
          check(await page.locator('main a[href="#technical-seo-example"]').count()===1 && await page.locator('#technical-seo-example').count()===1, label+': audit example');
          check(await page.locator('#technical-seo-migration-example a[href="/work/mb-legacy-roofing"]').count()===1, label+': migration proof');
          const question=page.locator('#technical-seo-faq details').first();
          await question.locator('summary').press('Enter');
          check(await question.evaluate(el=>el.open),label+': keyboard FAQ open');
          await question.locator('summary').press('Enter');
          check(!await question.evaluate(el=>el.open),label+': keyboard FAQ close');
          await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
          await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
          await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='dark');
          await axe(page,label+'-dark');
          await page.locator('#technical-seo-example').screenshot({path:path.join(out,label+'-example-dark.png')});
          await page.locator('#technical-seo-enquiry').screenshot({path:path.join(out,label+'-enquiry-dark.png')});
          await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
          await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='light');
          await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
        }
        if (stem === 'cro-service') {
          for (const position of ['hero','closing']) {
            check(await page.locator('main a[data-cta-position="'+position+'"][href="/contact?service=cro"]').count()===1, label+': '+position+' enquiry');
          }
          check(await page.locator('main a[href="#audit-deliverables"]').count()===1 && await page.locator('#audit-deliverables').count()===1, label+': audit scope');
          check(await page.locator('main a[href="/work/stone-pro-worktops"]').count()===1, label+': catalogue enquiry example');
        }
        if (stem === 'web-design') {
          const targets = await page.locator('main nav[aria-label="On this page"] a').evaluateAll(links =>
            links.map(link => document.getElementById(link.hash.slice(1))?.getBoundingClientRect().top ?? -1));
          check(targets.length === 5 && targets.every((y, i) => y >= 0 && (!i || y > targets[i - 1])), label + ': section links must follow page order');
          check(await page.locator('#web-pricing a[href="/website-cost-calculator"]').isVisible(),label+': comparison calculator');
          const note = page.locator('#web-pricing a[href="/insights/website-cost-uk"]');
          const clearance = await note.evaluate(link => {
            const plans = document.querySelector('#web-pricing [data-cta-position="pricing"]');
            return plans.getBoundingClientRect().top - link.closest('p').getBoundingClientRect().bottom;
          });
          check(clearance >= 16, label + ': cost guide must clear the pricing cards');
          const faq = page.locator('#web-faq details').first();
          await faq.locator('summary').press('Enter');
          check(await faq.evaluate(el => el.open), label + ': pricing answer opens by keyboard');
          await faq.locator('summary').press('Enter');
          await page.evaluate(() => window.scrollTo(0, 0));
        }
        if (stem === 'pricing') {
          const nav = page.locator('main nav[aria-label="Pricing sections"]');
          check(await nav.evaluate(el => el.scrollWidth <= el.clientWidth + 1), label + ': pricing navigation must fit');
          for (const guide of ['website-cost-uk', 'wordpress-vs-custom-coded-websites', 'google-ads-vs-meta-ads-uk']) {
            check(await page.locator('main a[href="/insights/' + guide + '"]').isVisible(), label + ': missing guide ' + guide);
          }
        }
        await axe(page,label);
        await page.screenshot({path:path.join(out,`${label}.png`),fullPage:true});
        report.interactions.push(`${label}: refreshed content, responsive layout and accessibility verified`);
      }
    }

    for (const [route,stem] of [['/work','work-authority'],['/work/floor-care-london','floor-case']]) {
      for (const [width,label] of [[390,`${stem}-mobile`],[1440,`${stem}-desktop`]]) {
        await page.setViewportSize({width,height:width===390?844:1000});
        await ready(page,route);
        await imagesReady(page,label);
        await layout(page,label);
        if (route==='/work') {
          const sectors = await page.locator('main nav[aria-label="Specialist sectors"] a').evaluateAll(nodes => nodes.map(a=>a.pathname));
          check(new Set(sectors).size===6 && sectors.includes('/industries/roofing') && sectors.includes('/industries/flooring-stone-restoration'),label+': all six sector links');
          const names=await page.locator('[data-studio-card] h3').allTextContents();
          check(names.slice(0,4).join('|')==='FloorCare London|London Marble Stone|Stone Pro Worktops|EXP Auto Parts', `${label}: authority case-study order is incorrect: ${names.slice(0,4).join('|')}`);
        } else {
          const links=page.locator('.case-service-links a');
          check(await links.count()===3, `${label}: Floor Care London should expose three connected service links`);
        }
        await page.screenshot({path:path.join(out,`${label}.png`),fullPage:true});
        report.interactions.push(`${label}: authority work route verified with images and responsive layout`);
      }
    }

    await ready(page,'/services/local-seo-london');
    const localUrl='https://wdmarketing.co.uk/services/local-seo-london';
    const localMeta=await page.evaluate(()=>{
      const schema=Array.from(document.querySelectorAll('main script[type="application/ld+json"]'),s=>JSON.parse(s.textContent));
      return {
        canonical:Array.from(document.querySelectorAll('link[rel="canonical"]'),l=>l.href),
        desc:document.querySelector('meta[name="description"]')?.content,
        service:schema.find(s=>s['@type']==='Service'),
        destinations:[...new Set(Array.from(document.querySelectorAll('main a[href^="/"]'),a=>a.pathname))]
      };
    });
    check(localMeta.canonical.length===1 && localMeta.canonical[0]===localUrl,'Local SEO canonical URL');
    check(localMeta.service?.url===localUrl && localMeta.service?.serviceType==='Local SEO' && localMeta.service?.description===localMeta.desc,'Local SEO service schema and description');
    check(localMeta.destinations.every(p=>routes.includes(p)),'Local SEO links must point to live sitemap routes');
    for (const width of [320,375,390,768,1024,1280,1440]) {
      await page.setViewportSize({width,height:900});
      const map=page.locator('#local-seo-content [role="img"]');
      const pins=await map.evaluate(el=>{
        const box=el.getBoundingClientRect();
        const labels=[...el.querySelectorAll('[data-area] span:last-child')].map(n=>n.getBoundingClientRect());
        const allFit=labels.every(r=>r.left>=box.left && r.right<=box.right && r.top>=box.top && r.bottom<=box.bottom);
        const clash=labels.some((a,i)=>labels.slice(i+1).some(b=>a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom));
        return {count:labels.length,allFit,clash,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+2};
      });
      check(pins.count===9 && pins.allFit && !pins.clash && !pins.overflow,'Local SEO map labels at '+width+': '+JSON.stringify(pins));
    }

    for (const [width,label] of [[390,'local-seo-mobile'],[1440,'local-seo-desktop']]) {
      await page.setViewportSize({width,height:width===390?844:1000});
      await ready(page,'/services/local-seo-london');
      await imagesReady(page,label);
      for (const position of ['hero','service','closing']) {
        check(await page.locator('main a[data-cta-position="'+position+'"][href="/contact?service=local-seo"]').count()===1,label+': '+position+' local brief');
      }
      const destinations=await page.locator('main nav[aria-label="On this page"] a').evaluateAll(links=>links.map(a=>document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top ?? -1));
      check(destinations.length===4 && destinations.every((y,i)=>y>=0 && (!i || y>destinations[i-1])),label+': Local SEO navigation order');
      check(await page.locator('#local-seo-work a[href^="/work/"]').count()===3,label+': three local projects');
      check(await page.locator('#local-seo-work img').evaluate(el=>el.naturalWidth>0 && el.alt.includes('Hanover Square')),label+': London project gallery');
      const guideLink=await page.locator('main a[href*="growth-stack-for-local-services#local-discovery"]').getAttribute('href');
      check(guideLink==='/insights/growth-stack-for-local-services#local-discovery',label+': guide section');
      const question=page.locator('#local-seo-faq details').first();
      for (const open of [true,false]) {
        await question.locator('summary').press('Enter');
        check(await question.evaluate(el=>el.open)===open,label+': Local SEO FAQ keyboard');
      }
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
      await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='dark');
      await axe(page,label+'-dark');
      await page.locator('#local-seo-system').screenshot({path:path.join(out,label+'-maps-dark.png')});
      await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
      await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='light');
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      check(await page.locator('main h1').count()===1,`${label}: expected one H1`);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),`${label}: horizontal overflow`);
      await axe(page,label);
      await page.screenshot({path:path.join(out,`${label}.png`),fullPage:true});
      report.interactions.push(`${label}: Local SEO route, images loaded, accessible structure, no horizontal overflow`);
    }


    for (const [width,label] of [[390,'meta-ads-mobile'],[1440,'meta-ads-desktop']]) {
      await page.setViewportSize({width,height:width===390?844:1000});
      await ready(page,'/services/meta-ads');
      await imagesReady(page,label);
      const network=page.locator('[data-meta-network]');
      check(await network.count()===1,`${label}: missing Meta acquisition network`);
      const brandIcons=page.locator('[data-meta-brand-icon]');
      check(await brandIcons.count()===6,`${label}: expected six SVG brand icons`);
      check(await brandIcons.evaluateAll(nodes=>nodes.every(node=>node.tagName.toLowerCase()==='svg')),`${label}: brand icons must render as SVG`);
      const orbits=page.locator('[data-meta-orbit]');
      check(await orbits.count()===2,`${label}: expected two circular orbit tracks`);
      check(await orbits.evaluateAll(nodes=>nodes.every(node=>!node.getAnimations().length)),
        `${label}: no timed orbit animations under reduced motion`);
      const networkText=await network.textContent();
      check(!/[☎✉∞◎↳↗]/u.test(networkText||''),`${label}: emoji-like network marks remain`);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),`${label}: horizontal overflow`);
      await axe(page,label);
      await page.screenshot({path:path.join(out,`${label}.png`),fullPage:true});
      report.interactions.push(`${label}: six SVG brand icons, two static orbit tracks under reduced motion, no emoji-like marks, no horizontal overflow`);
    }

    const configResponse=await context.request.get(base+'/api/contact/config');
    check(configResponse.status()===200,'Contact config endpoint unavailable');
    const contactConfig=await configResponse.json();
    check(contactConfig.accepting===false,'CI preview must keep contact sending disabled');
    const valid=await context.request.post(base+'/api/contact',{data:{name:'UI Audit',email:'audit@example.com',service:'SEO',budget:'Not sure',message:'Automated launch-gate test. Do not send.'}});
    check(valid.status()===503,'Unconfigured contact endpoint must not claim successful delivery');
    report.interactions.push('Contact preview config / truthful unconfigured-delivery gate');
  } catch(error) { report.failures.push(error.stack || error.message); }
  finally { await browser.close(); fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)); console.log(JSON.stringify({viewports:report.viewports.length,routes:report.routes.length,accessibilityScans:report.accessibility.length,failures:report.failures},null,2)); if(report.failures.length) process.exitCode=1; }
})();
