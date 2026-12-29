// Check both scroll directions in the verified Worker, with outbound requests blocked.
const path = require('node:path');

const examples = [
  ['/about', '[data-wd-scene]'],
  ['/services', '[data-wd-scene]'],
  ['/pricing', '[data-wd-scene]'],
  ['/insights', '[data-wd-scene]'],
  ['/work', '[data-project-reel]', '[data-device]'],
  ['/work/floor-care-london', '[data-project-reel]', '[data-device]'],
  ['/work/stone-pro-worktops', '[data-project-reel]', '[data-device]'],
  ['/work/mb-legacy-roofing', '[data-roofing-system]'],
  ['/services/meta-ads', '[data-meta-network]', '[data-meta-orbit]'],
  ['/industries/stone-worktops', '[data-project-reel]', '[data-device]'],
  ['/insights/seo-that-generates-leads','.article-media [data-media-state=image]','img'],
  ['/website-cost-calculator'],
  ['/privacy'],
  ['/services/seo', '#seo-growth figure[data-wd-illustration]', '[data-chart-clip]']
];

async function scroll(page, top) {
  return page.evaluate(async top => {
    scrollTo({top, behavior:'instant'});
    for (let i=0; i<4; i++) await new Promise(requestAnimationFrame);
    const root = document.querySelector('main');
    return {
      y:scrollY,
      progress:parseFloat(getComputedStyle(root).getPropertyValue('--wd-progress')),
      expected:scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      overflow:document.documentElement.scrollWidth - innerWidth
    };
  }, top);
}

async function pose(target, part) {
  return target.evaluate((el, part) => {
    if (!part) return [parseFloat(getComputedStyle(el).getPropertyValue('--wd-reel'))];
    if (part === '[data-chart-clip]') return [el.querySelector(part).width.baseVal.value];
    return [...el.querySelectorAll(part)].filter(node => node.getClientRects().length).flatMap(node => {
      const matrix = getComputedStyle(node).transform;
      return Array.from(new DOMMatrixReadOnly(matrix==='none' ? undefined : matrix).toFloat64Array());
    });
  }, part);
}

module.exports = async function checkInnerMotion(browser, {ready, check, out, report}) {
  const base = new URL(process.env.QA_BASE_URL || 'http://localhost:3000');
  if (!['127.0.0.1','localhost','[::1]'].includes(base.hostname)) throw Error('Motion audit needs a local Worker');
  for (const [width,height] of [[390,765], [1440,900]]) {
    const phone = width === 390;
    const context = await browser.newContext({viewport:{width,height}, isMobile:phone,
      hasTouch:phone, reducedMotion:'no-preference', serviceWorkers:'block'});
    try {
      await context.route('**/*', route => new URL(route.request().url()).origin === base.origin ?
        route.continue() : route.abort());
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      page.on('pageerror', error => report.failures.push(page.url() + ': ' + error.message));
      const active = page.locator('#main-content[data-wd-scroll-page]');
      const controls = page.getByRole('button', {name:/^(play|pause|resume|replay|stop|playback)\b/i});
      const capture = async name => {
        await page.waitForFunction(() => [...document.querySelectorAll('main img')].every(img => {
          const b = img.getBoundingClientRect();
          return !b.width || !b.height || b.bottom<=0 || b.top>=innerHeight ||
            b.left>=innerWidth || b.right<=0 || img.complete;
        }));
        await page.screenshot({quality:88, path:path.join(out, 'inner-'+width+'-'+name+'.jpg')});
      };
      for (const [route, selector, part] of examples) {
        const label = route + ' at ' + width + ': ';
        const stem = route.split('/').at(-1);
        await ready(page, route);
        if (route === '/about') await page.getByRole('button',{name:'Reject analytics',exact:true}).click();
        await active.waitFor({state:'attached'});
        const start = await scroll(page,0);
        check(start.y===0 && Math.abs(start.progress)<.01 && start.overflow<=1, label+'initial position');
        check(!await controls.count() && !await page.locator('video[controls],audio[controls]').count(), label+'no playback UI');
        if (route === '/work') {
          const links = await active.locator('[data-studio-card]').evaluateAll(cards => cards.map(card =>
            card.querySelector('[data-project-reel]') && card.querySelector('a[href^="/work/"]')?.getAttribute('href')));
          check(links.length>=14 && links.every(Boolean) && new Set(links).size===links.length,
            label+'each project has its own visual and case study link');
        }
        check(await active.locator('h1').evaluate(el => {
          const b = el.getBoundingClientRect();
          return b.width>0 && b.height>0 && b.left>=-1 && b.right<=innerWidth+1 && el.scrollWidth<=el.clientWidth+2;
        }), label+'heading fits');
        if (route === '/about') {
          await active.locator('[data-wd-scene=mark][data-ready]').waitFor({state:'attached'});
          const surface = await active.locator('[data-wd-scene] canvas').evaluate(el =>
            [el.width,el.height,el.getBoundingClientRect().width,el.getBoundingClientRect().height]);
          check(surface[0] > 0 && surface[1] > 0 && surface[0]*surface[1] <= 724000
            && Math.abs(surface[0]/surface[1]-surface[2]/surface[3])<.02, label+'3D cover resolution');
        }
        await capture(stem+'-entry');
        const target = selector ? active.locator(selector).first() : null;
        const centre = target && await target.evaluate(el => {
          const box = el.getBoundingClientRect();
          return scrollY + box.top + box.height/2;
        });
        const initial = await scroll(page, target ? centre-height*.76 : 0);
        const before = target && await pose(target, part);
        const next = await scroll(page, target ? centre-height*.22 : height*.7);
        const after = target && await pose(target, part);
        check(next.y>initial.y && next.progress>initial.progress && Math.abs(next.progress-next.expected)<.03
          && next.overflow<=1, label+'page tracks native scroll');
        if (target) {
          // Centre diagrams for review, keeping the partially departed cover visible on the studio pages.
          if (selector !== '[data-wd-scene]') await scroll(page,centre-height*.45);
          await capture(stem+'-scroll');
        }
        const back = await scroll(page, initial.y);
        check(back.y===initial.y && Math.abs(back.progress-initial.progress)<.01, label+'scroll reversal');
        if (target) {
          const reversed = await pose(target, part);
          check(before.some((v,i)=>Math.abs(v-after[i])>.001), label+selector+' moves');
          check(reversed.length===before.length && before.every((v,i)=>Math.abs(v-reversed[i])<.01),
            label+selector+' returns to its original pose');
        }
      }

      // A runtime preference change must also restore the complete static illustration.
      await page.emulateMedia({reducedMotion:'reduce'});
      await active.waitFor({state:'detached'});
      check(await page.locator('#seo-growth').evaluate(el => el.dataset.complete==='true' &&
        el.querySelector('[data-seo-metric]').textContent==='120,000'),
        'SEO illustration reaches its static state at '+width);
      await page.emulateMedia({reducedMotion:'no-preference'});
      await active.waitFor({state:'attached'});

      // Follow a real Next link from the SEO page. Never submit a brief.
      const link = active.locator('a[data-cta-position="hero"][href="/contact?service=seo"]');
      await link.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
      await link.focus();
      check(await link.evaluate(el => {
        const b = el.getBoundingClientRect();
        return el===document.activeElement && el.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2));
      }), 'SEO link accessible above the contact bar at '+width);
      await page.keyboard.press('Enter');
      await page.waitForURL('**/contact?service=seo');
      await active.locator('#project-message').waitFor({state:'visible'});
      await scroll(page,0);
      await capture('contact-entry');
      check(!await controls.count() && !await page.locator('[data-mobile-actions]').isVisible(),
        'No playback controls or duplicate contact bar at '+width);
      await page.emulateMedia({reducedMotion:'reduce'});
      await active.waitFor({state:'detached'});
      await page.locator('#project-message').focus();
      check(await page.locator('#project-message').evaluate(el => el===document.activeElement),
        'Brief stays usable after switching to reduced motion at '+width);
      const nextStep = page.locator('.project-form button[type=submit]');
      const palette = () => nextStep.evaluate(el => {
        const card = el.closest('form');
        return [getComputedStyle(el).backgroundColor, getComputedStyle(el).color,
          getComputedStyle(card.querySelector('[role=progressbar] span')).backgroundColor];
      });
      const light = await palette();
      await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});
      await page.waitForFunction(()=>document.documentElement.dataset.colorScheme==='dark');
      await nextStep.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
      await capture('contact-dark');
      const dark = await palette();
      check(light[0]!==light[1] && light.every((v,i)=>v===dark[i]),
        'Contact card retains its action and progress colours in dark mode at '+width);
      await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
      if (phone) {
        // Exercise each project beyond the index and check the alternate mobile poses.
        await page.emulateMedia({reducedMotion:'no-preference'});
        await page.setViewportSize({width:375,height:740});
        const map = await (await context.request.get(base.origin+'/sitemap.xml')).text();
        const routes = Array.from(map.matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname);
        const cases = routes.filter(url=>url.startsWith('/work/'));
        check(cases.length===14,'All fourteen case studies are reachable');
        for (const path of cases) {
          await ready(page,path);
          const target = active.locator('[data-case-study] [data-project-reel]').first();
          await target.waitFor({state:'visible'});
          const centre = await target.evaluate(el=>el.getBoundingClientRect().top+scrollY+el.offsetHeight/2);
          const first = await scroll(page,centre-520);
          const poseA = await pose(target,'[data-device]');
          const mid = await scroll(page,centre-330);
          await capture('case-'+path.split('/').at(-1));
          const poseB = await pose(target,'[data-device]');
          const final = await scroll(page,first.y);
          const poseC = await pose(target,'[data-device]');
          check(mid.overflow<=1 && final.y===first.y && poseA.some((v,i)=>Math.abs(v-poseB[i])>.001)
            && poseA.every((v,i)=>Math.abs(v-poseC[i])<.01), path+': reversible device view at 375');
        }
        report.interactions.push('Each case study at 375px, forward and reverse');
        // Include every other interior URL, even those sharing a template.
        const covered = new Set(['/', '/contact', ...cases, ...examples.map(([url])=>url)]);
        for (const route of routes.filter(url=>!covered.has(url))) {
          await ready(page,route);
          await active.waitFor({state:'attached'});
          const first = await scroll(page,0);
          const mid = await scroll(page,550);
          const back = await scroll(page,0);
          check(!await controls.count() && !await page.locator('video[controls],audio[controls]').count(),
            route+': motion has no playback UI at 375');
          check(first.progress===0 && mid.progress>0 && Math.abs(mid.progress-mid.expected)<.03
            && mid.overflow<=1 && back.progress===0, route+': native scroll and reversal at 375');
        }
        report.interactions.push('Motion enabled across all '+(routes.length-1)+' interior routes at phone width');
      }
      report.interactions.push('Internal routes '+width+': reversible scroll, no playback controls, keyboard SEO link and reduced motion');
    } catch (error) {
      report.failures.push('Internal motion '+width+': '+error.stack);
    } finally {
      await context.close();
    }
  }
};
