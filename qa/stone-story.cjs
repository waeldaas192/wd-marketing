// Run against the same isolated Worker as the main audit. No external submissions.
const path = require('node:path');

module.exports = async function checkStoneStory(browser, {ready, check, out, report}) {
  for (const width of [390, 1440]) {
    const mobile = width < 760;
    const height = mobile ? 844 : 920;
    const context = await browser.newContext({viewport:{width,height}, hasTouch:mobile, isMobile:mobile, reducedMotion:'no-preference'});
    try {
      const page = await context.newPage();
      page.on('pageerror', e => report.failures.push('Stone Pro interaction: ' + e.message));
      page.setDefaultTimeout(12000);
      await ready(page);
      await page.getByRole('button',{name:'Reject analytics',exact:true}).click();
      const playback = page.getByRole('button',{name:/^(play|pause|resume|stop)(\s|$)/i});
      const openGallery = async () => {
        const summary = page.locator('#work > details:not([open]) > summary, details#work:not([open]) > summary');
        if (await summary.count()) await summary.click();
      };
      await openGallery();
      check(await playback.count()===0,'Unexpected homepage playback controls at '+width);
      const card = page.locator('.sg-story');
      const shot = card.getByRole('group',{name:'Stone Pro project views'});
      const view = name => shot.getByRole('button',{name,exact:true});
      const gotoShot = async p => {
        await card.evaluate((node, {p,mobile}) => {
          const start = innerHeight * (mobile ? .93 : .73);
          const end = mobile ? Math.min(innerHeight*.36,300) : Math.min(innerHeight*.18,148);
          const anchor = mobile ? node.querySelector('.sg-device') : node;
          const top = scrollY + anchor.getBoundingClientRect().top - (start - p * (start - end));
          scrollTo({top,behavior:'instant'});
        }, {p,mobile});
      };
      const settled = p => page.waitForFunction(value => {
        const v = document.querySelector('.sg-story').style.getPropertyValue('--shot');
        return v && Math.abs(Number(v)-value)<.012;
      }, p).catch(async error => {
        const status = await card.evaluate(el => ({
          shot:el.style.getPropertyValue('--shot'), step:el.dataset.step, y:scrollY,
          top:el.getBoundingClientRect().top, focus:document.activeElement?.innerText?.slice(0,60),
          visible:el.checkVisibility(), open:el.closest('details')?.open
        }));
        await page.screenshot({path:path.join(out,'stone-focus-'+width+'.jpg')});
        throw new Error('Stone view '+p+' at '+width+' '+JSON.stringify(status)+' '+error.message);
      });
      await card.locator('.sg-chapters[data-ready="true"]').waitFor();
      await shot.waitFor();
      await card.evaluate(el=>Promise.all([...el.querySelectorAll('img')].map(img=>img.decode())));
      await gotoShot(.5);
      await settled(.5);
      check(await view('Catalogue').getAttribute('aria-pressed')==='true', 'Scroll to catalogue at '+width);
      await page.screenshot({path:path.join(out,'studio-scroll-'+width+'.jpg'),quality:92});
      await gotoShot(1);
      await settled(1);
      check(await view('Website').getAttribute('aria-pressed')==='true', 'Scroll to devices at '+width);
      await gotoShot(.5);
      await settled(.5);
      await gotoShot(0);
      await page.waitForFunction(()=>document.querySelector('.sg-story').dataset.step==='0');
      await settled(await card.evaluate((node,mobile)=>{
        const top = (mobile ? node.querySelector('.sg-device') : node).getBoundingClientRect().top;
        const start = innerHeight * (mobile ? .93 : .73);
        const end = mobile ? Math.min(innerHeight*.36,300) : Math.min(innerHeight*.18,148);
        return Math.max(0,(start-top)/(start-end));
      },mobile));
      await page.screenshot({path:path.join(out,'studio-entry-'+width+'.jpg'),quality:92});
      await card.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      const activate = locator => mobile ? locator.tap() : locator.click();
      await activate(view('Samples'));
      await settled(0);
      await gotoShot(.5);
      await settled(.5);
      check(await view('Catalogue').getAttribute('aria-pressed')==='true','Scroll after manual choice at '+width);
      await card.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await view('Samples').press('Enter');
      await settled(0);
      const before = await card.boundingBox();
      for (const [index, name] of ['Samples','Catalogue','Website'].entries()) {
        await view(name).press('Space');
        await settled(index/2);
        const box = await card.boundingBox();
        check(Math.abs(before.height-box.height)<1, 'Changing view shifted the project at '+width);
        check(await view(name).getAttribute('aria-pressed')==='true', 'Keyboard view '+name+' at '+width);
        check(await card.evaluate((el,i)=>{
          const opacity = selector => Number(getComputedStyle(el.querySelector(selector)).opacity);
          return opacity('.sg-display') === Number(i>0) && opacity('.sg-handset') === Number(i===2)
              && opacity('.sg-drawing') === Number(i===0)
              && [...el.querySelectorAll('img')].every(img=>img.naturalWidth>0 && img.getBoundingClientRect().width>0);
        },index),'Painted Stone Pro layers for '+name+' at '+width);
        await card.screenshot({path:path.join(out,'stone-'+width+'-'+index+'.jpg'),quality:94,animations:'allow'});
      }
      const link = card.getByRole('link',{name:/View project/});
      const study = page.locator('#work dialog[open]');
      await activate(link);
      await study.waitFor();
      await page.keyboard.press('Escape');
      await study.waitFor({state:'hidden'});
      await link.press('Enter');
      await study.waitFor();
      check(await study.locator('a').first().getAttribute('href')==='/work/stone-pro-worktops','Stone case link');
      await page.keyboard.press('Escape');
      await study.waitFor({state:'hidden'});
      check(await link.evaluate(el=>el===document.activeElement),'Stone link retains keyboard focus');
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.waitForFunction(()=>!document.querySelector('.sg-story').style.getPropertyValue('--shot'));
      check(await playback.count()===0,'Unexpected playback controls with reduced motion at '+width);
      await view('Catalogue').press('Enter');
      await gotoShot(1);
      check(await view('Catalogue').getAttribute('aria-pressed')==='true','Reduced motion respects manual choice');
      await page.emulateMedia({reducedMotion:'no-preference'});
      const directory = page.locator('#work > details[data-project-directory]');
      if (await directory.count()) await page.locator('#work > details[data-project-directory]:not([open])').waitFor({state:'attached'});
      await openGallery();
      await gotoShot(.5);
      await settled(.5);
      check(await view('Catalogue').getAttribute('aria-pressed')==='true','Scroll restored after system motion change at '+width);
      await view('Website').press('Enter');
      await settled(1);
      check(await view('Website').getAttribute('aria-pressed')==='true','Manual view after scroll at '+width);
      check(await playback.count()===0,'Playback controls returned with motion enabled at '+width);
      report.interactions.push('Stone Pro scroll, reversal, pointer/touch, keyboard, focus and reduced motion without playback controls at '+width);
    } finally { await context.close(); }
  }
};
