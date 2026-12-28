// Exercise the production bundle on the isolated local Worker. Never submit a form.
const path = require('node:path');

async function hasWebGL2(browser) {
  const probe = await browser.newPage();
  try {
    return await probe.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      return !!gl && !gl.isContextLost();
    });
  } finally {
    await probe.close();
  }
}

module.exports = async function checkRibbonScene(browser, {ready, check, out, report}) {
  const base = new URL(process.env.QA_BASE_URL || 'http://localhost:3000');
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(base.hostname)) {
    throw new Error('Ribbon audit requires a loopback Worker preview');
  }
  const duration = 61.3;
  // Independent expectations. Reordering the rendered case studies should fail the audit.
  const projects = [
    ['stone', 9.4, 'stone-pro-worktops'],
    ['exp', 15.44, 'exp-auto-parts'],
    ['bunyan', 21.15, 'bunyan-london'],
    ['classic', 26.96, 'classic-kitchens-bathrooms-crm'],
    ['floor', 30.15, 'floor-care-london'],
    ['london', 33.45, 'london-marble-stone'],
    ['sma', 36.75, 'sma-marble'],
    ['mb', 40.05, 'mb-legacy-roofing'],
    ['polish', 43.35, 'marble-stone-polishing'],
    ['amici', 46.65, 'amici-executive-assistants'],
    ['capital', 49.95, 'km-capital-roofing'],
    ['tim', 53.25, 'tim-paints-tiles'],
    ['prestige', 56.55, 'prestige-painters'],
    ['naranj', 59.85, 'naranj-glasgow']
  ];
  const samples = [
    ['intro', 0],
    ['passage', 4.4],
    ...projects,
    ['end', duration],
    ['reverse', projects[0][1], projects[0][2]]
  ];
  const captures = new Set(['intro', 'passage', 'stone', 'exp', 'bunyan', 'classic',
    'floor', 'polish', 'amici', 'naranj', 'end', 'reverse']);
  const sections = ['services', 'industries', 'journey', 'about', 'faq', 'start-a-project', 'footer'];
  let runner = browser;
  try {
    let supported = await hasWebGL2(browser);
    if (!supported) {
      // Software rendering is confined to this local fixture, never the live site.
      runner = await browser.browserType().launch({args:['--enable-unsafe-swiftshader']});
      supported = await hasWebGL2(runner);
    }
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      const mobile = width === 390;
      const context = await runner.newContext({
        viewport:{width, height}, isMobile:mobile, hasTouch:mobile,
        reducedMotion:'no-preference', serviceWorkers:'block'
      });
      try {
        await context.route('**/*', route =>
          new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort());
        const page = await context.newPage();
        const tag = 'Ribbon ' + width + ': ';
        page.setDefaultTimeout(15000);
        page.on('pageerror', err => report.failures.push(tag + err.message));
        page.on('console', msg => {
          if (msg.type() === 'error') report.failures.push(tag + msg.text().slice(0, 400));
        });
        await ready(page);
        await page.getByRole('button', {name:'Reject analytics', exact:true}).click();
        const main = page.locator('main');
        const root = main.locator('[data-ribbon]');
        const frame = root.locator('.wd-frame');
        const canvas = main.locator('.wd-visual canvas');
        const screenshot = name => page.screenshot({
          path:path.join(out, 'ribbon-' + width + '-' + name + '.jpg'), quality:94
        });
        const playback = main.getByRole('button', {name:/\b(play|pause|replay|resume|playback)\b/i});
        await frame.waitFor({state:'visible'});
        await frame.locator('h1').waitFor({state:'visible'});
        check(await page.locator('main h1').count() === 1, tag + 'single HTML headline');
        check(await canvas.count() === 1 && await root.locator('.wd-visual').count() === 0,
          tag + 'one shared scene canvas outside the sticky track');
        check(await main.locator('[data-play], .wd-play, .sg-pause, [data-journey-control], video[controls], audio[controls]').count() === 0,
          tag + 'no showreel, pause or native media controls');
        if (supported) {
          await page.locator('[data-ribbon][data-render="webgl"]').waitFor({state:'attached', timeout:25000});
          await canvas.waitFor({state:'visible'});
          const surface = await canvas.evaluate(el => {
            const gl = el.getContext('webgl2');
            if (!gl || gl.isContextLost()) return null;
            const ext = gl.getExtension('WEBGL_debug_renderer_info');
            return {width:gl.drawingBufferWidth, height:gl.drawingBufferHeight,
              renderer:gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)};
          });
          check(surface && surface.width > 0 && surface.height > 0, tag + 'live WebGL 2 drawing buffer');
          console.log(tag + 'WebGL 2', surface);
        } else {
          report.notes.push(tag + 'WebGL 2 unavailable even in software. Testing fallback content.');
        }
        check(await frame.evaluate(el => getComputedStyle(el).position === 'sticky'), tag + 'sticky scene');
        // Wait for the actual entrance animation before measuring pixel bounds.
        await main.evaluate(el => Promise.all(el.getAnimations()
          .filter(a => a.id === 'wd-route-enter').map(a => a.finished.catch(() => {}))));
        for (const [name, time, project] of samples) {
          const range = await root.evaluate((node, progress) => {
            const travel = node.offsetHeight - node.querySelector('.wd-frame').offsetHeight;
            const top = scrollY + node.getBoundingClientRect().top + travel * progress;
            scrollTo({top, behavior:'instant'});
            return travel;
          }, time / duration);
          if (range <= 0 && !supported) {
            await screenshot('fallback');
            break;
          }
          check(range > 0, tag + 'positive scroll distance');
          await page.waitForFunction(({time, supported}) => {
            const node = document.querySelector('[data-ribbon]');
            const value = node?.dataset.time;
            return value != null && value !== '' && Math.abs(Number(value) - time) < .06 &&
              (!supported || (node.dataset.render === 'webgl' && document.querySelector('main .wd-visual canvas')?.dataset.at === value));
          }, {time, supported}).catch(async err => {
            const debug = await root.evaluate(node => ({time: node.dataset.time, offset:scrollY,
              top:node.getBoundingClientRect().top, height:node.offsetHeight,
              stage: node.querySelector('.wd-frame').offsetHeight, render:node.dataset.render}));
            throw new Error(name + ' at ' + time + ' ' + JSON.stringify(debug) + ' ' + err.message);
          });
          const state = await frame.evaluate(el => {
            const box = el.getBoundingClientRect();
            const root = el.closest('[data-ribbon]');
            return {time:root.dataset.time, renderer:root.dataset.render,
              painted:document.querySelector('main .wd-visual canvas')?.dataset.at,
              pinned:Math.abs(box.top) < 2 && box.bottom <= innerHeight + 2,
              fits:box.left >= -1 && box.right <= innerWidth + 1 &&
                document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1};
          });
          console.log(tag + name, state);
          check(state.pinned && state.fits, tag + name + ' fits the viewport without overflow');
          check(!supported || (state.renderer === 'webgl' && state.painted === state.time),
            tag + name + ' paints the current scroll position in WebGL');
          check(await playback.count() === 0, tag + name + ' has no playback button');
          if (project) {
            check(await frame.locator('a[href^="/work/"]:visible').count() === 1,
              tag + name + ' exposes only the active project');
            const link = frame.locator('a[href="/work/' + project + '"]:visible');
            await link.waitFor({state:'visible'});
            // Playwright performs all hit tests but sends no click or navigation.
            if (mobile) await link.tap({trial:true});
            else await link.click({trial:true});
          }
          if (mobile && name === 'intro') {
            check(await frame.evaluate(el=>{
              const visual = document.querySelector('main .wd-visual').getBoundingClientRect();
              const dock = document.querySelector('nav[data-mobile-actions]').getBoundingClientRect();
              return Math.abs(visual.top) <= 1 && Math.abs(visual.bottom-dock.top) <= 1 &&
                Math.abs(el.getBoundingClientRect().bottom-dock.top) <= 1;
            }), tag + 'intro meets the solid bar without clipping the canvas');
          }
          if (mobile && project) {
            const layout = await frame.evaluate(el => {
              const scene = el.querySelector('.wd-case.wd-current');
              const visual = document.querySelector('main .wd-visual');
              const bar = document.querySelector('nav[data-mobile-actions]');
              const rect = node => node.getBoundingClientRect();
              const onScreen = node => {
                const b = rect(node);
                return b.width > 0 && b.height > 0 && b.left >= -1 && b.right <= innerWidth + 1 &&
                  b.top >= -1 && b.bottom <= innerHeight + 1 && getComputedStyle(node).visibility === 'visible';
              };
              const logo = el.querySelector('.wd-mini a[href="#home-title"]');
              const extra = el.querySelector('.wd-mini a[href="/contact"]');
              const counter = el.querySelector('.wd-counter');
              const label = scene.querySelector('.wd-label');
              const title = scene.querySelector('h2');
              const subtitle = scene.querySelector('p');
              const view = scene.querySelector('.wd-view');
              const services = el.querySelector('.wd-index-link');
              const call = bar.querySelector('a[href^="tel:"]');
              const quote = bar.querySelector('a[href="/contact"]');
              return {
                cover: getComputedStyle(visual).position === 'fixed' && rect(visual).top <= 1 &&
                  rect(visual).bottom >= innerHeight - 1 && rect(visual).width >= innerWidth - 1,
                dock: getComputedStyle(bar).position === 'fixed' && Math.abs(rect(bar).bottom - innerHeight) <= 1 &&
                  [call, quote].every(onScreen) && rect(call).right <= rect(quote).left + 1,
                header: (!extra || !onScreen(extra)) && [logo, counter].every(onScreen) &&
                  rect(logo).right <= rect(counter).left + 1 && Math.max(rect(logo).bottom, rect(counter).bottom) <= rect(label).top + 1,
                heading: [label, title, subtitle].every(onScreen) && title.scrollWidth <= title.clientWidth + 2 &&
                  rect(label).bottom <= rect(title).top + 1 && rect(title).bottom <= rect(subtitle).top + 1,
                links: [view, services].every(onScreen) && rect(view).right <= rect(services).left + 1 &&
                  rect(subtitle).bottom <= Math.min(rect(view).top, rect(services).top) + 1 &&
                  Math.max(rect(view).bottom, rect(services).bottom) <= Math.min(rect(call).top, rect(quote).top) + 1
              };
            });
            for (const [part, ok] of Object.entries(layout)) check(ok, tag + name + ' mobile ' + part + ' fits without gaps or overlap');
          }
          if (captures.has(name)) await screenshot(name);
        }
        // The scene continues beyond the sticky frame. Tail progress is separate from film time.
        for (const name of sections) {
          const section = page.locator(name === 'footer' ? 'footer[data-studio-footer]' : '#' + name);
          await section.waitFor({state:'visible'});
          await section.evaluate(async el => {
            const box = el.getBoundingClientRect();
            scrollTo({top:scrollY + box.top + (box.height - innerHeight) / 2, behavior:'instant'});
            // Let scroll listeners and their scheduled canvas draw finish.
            await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          });
          if (supported) {
            await page.waitForFunction(() => Number(document.querySelector('[data-ribbon]')?.dataset.tail) > 0);
            const state = await canvas.evaluate(el => {
              const gl = el.getContext('webgl2');
              const box = el.getBoundingClientRect();
              const track = document.querySelector('[data-ribbon]');
              return {tail:Number(track.dataset.tail), renderer:track.dataset.render,
                painted:el.dataset.at, live:!!gl && !gl.isContextLost() &&
                  gl.drawingBufferWidth > 0 && gl.drawingBufferHeight > 0,
                onScreen:box.top < innerHeight && box.bottom > 0 && box.left < innerWidth && box.right > 0};
            });
            console.log(tag + name, state);
            check(state.renderer === 'webgl' && state.live && state.onScreen && await canvas.isVisible(),
              tag + name + ' retains a visible WebGL drawing buffer');
          }
          check(await section.evaluate(el => {
            const box = el.getBoundingClientRect();
            return box.top < innerHeight && box.bottom > 0 &&
              document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1;
          }), tag + name + ' is in view without horizontal overflow');
          check(await playback.count() === 0, tag + name + ' has no playback button');
          await screenshot(name);
        }
        report.interactions.push(tag + (supported ?
          'WebGL 2 scroll through 14 projects, link hit tests, reversal and continuing canvas to footer' :
          'fallback layout through footer'));
        if (mobile) {
          const [name, time] = projects[8];
          try {
            for (const [w, h] of [[390, 765], [320, 568], [430, 932]]) {
              await page.setViewportSize({width:w, height:h});
              await root.evaluate(async (node, progress) => {
                await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
                const travel = node.offsetHeight - node.querySelector('.wd-frame').offsetHeight;
                scrollTo({top:scrollY + node.getBoundingClientRect().top + travel * progress, behavior:'instant'});
              }, time / duration);
              await page.waitForFunction(({name, time, supported}) => {
                const node = document.querySelector('[data-ribbon]');
                const value = node.dataset.time;
                return Math.abs(Number(value) - time) < .06 && node.querySelector('.wd-case.wd-current')?.dataset.projectScene === name &&
                  (!supported || document.querySelector('main .wd-visual canvas')?.dataset.at === value);
              }, {name, time, supported});
              check(await frame.evaluate(el => {
                const box = selector => document.querySelector(selector).getBoundingClientRect();
                const visual = box('main .wd-visual');
                const bar = box('nav[data-mobile-actions]');
                const view = box('.wd-case.wd-current .wd-view');
                const services = box('.wd-frame .wd-index-link');
                const title = el.querySelector('.wd-case.wd-current h2');
                return visual.top <= 1 && visual.bottom >= innerHeight - 1 && Math.abs(bar.bottom - innerHeight) <= 1 &&
                  view.width > 0 && services.width > 0 && view.right <= services.left + 1 &&
                  Math.max(view.bottom, services.bottom) <= box('nav[data-mobile-actions] a').top + 1 &&
                  title.scrollWidth <= title.clientWidth + 2 && document.documentElement.scrollWidth <= innerWidth + 1;
              }), tag + name + ' fills ' + w + 'x' + h + ' and clears the mobile controls');
              await screenshot('polish-'+h);
            }
          } finally {
            await page.setViewportSize({width, height});
            await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
          }
        }
        if (mobile) {
          // Revisit the collisions from the iPhone recording in both directions.
          const align = async (selector, fraction) => page.locator(selector).evaluate(async (el, f) => {
            const dock = document.querySelector('[data-mobile-actions]').getBoundingClientRect();
            const box = el.getBoundingClientRect();
            const target = f === null ? (dock.top + dock.bottom) / 2 : dock.top * f;
            scrollTo({top:scrollY + box.top + box.height / 2 - target, behavior:'instant'});
            const tick = () => new Promise(done => requestAnimationFrame(done));
            await tick(); await tick(); await tick();
          }, fraction);
          for (const direction of ['down', 'up']) {
            const summary = '#work > details > summary';
            await align(summary, direction === 'up' ? .76 : 1.24);
            await align(summary, null);
            check(await page.locator(summary).evaluate(el => {
              const bar = document.querySelector('[data-mobile-actions]');
              const dock = bar.getBoundingClientRect(), box = el.getBoundingClientRect();
              const middle = (dock.top + dock.bottom) / 2;
              const layers = document.elementsFromPoint(box.left + 40, middle);
              return box.top < middle && box.bottom > middle &&
                !layers.some(layer => el.contains(layer)) && getComputedStyle(bar).backgroundColor === 'rgba(0, 0, 0, 0)';
            }), tag + 'work heading stays clipped behind the transparent dock going ' + direction);
            await screenshot('handoff-' + direction);
          }
          await align('#work > details > summary',.67);
          await page.locator('#work > details > summary').tap({trial:true});
          await screenshot('work-revealed');
          const slot = '#start-a-project .wd-sign-slot';
          for (const [name, fraction] of [['enter',.72], ['centre',.5], ['leave',.27], ['return',.68]]) {
            await align(slot, fraction);
            const shot = await screenshot('contact-' + name);
            // Measure the actual rendered pink highlights. The HTML alone did
            // not reveal the logo crossing the email when the page was moving.
            const bounds = await page.locator(slot).evaluate(async (el, encoded) => {
              const box = el.getBoundingClientRect(), contact = el.closest('section');
              const above = contact.querySelector('p').getBoundingClientRect().bottom;
              const below = contact.querySelector('.wd-direct').getBoundingClientRect().top;
              const image = await createImageBitmap(new Blob([Uint8Array.from(atob(encoded), c => c.charCodeAt(0))]));
              const ctx = new OffscreenCanvas(innerWidth,innerHeight).getContext('2d');
              ctx.drawImage(image,0,0,innerWidth,innerHeight);
              image.close();
              const pixels = ctx.getImageData(0,0,innerWidth,innerHeight).data;
              const count = new Uint16Array(innerHeight);
              let first = Infinity, last = -1;
              for (let i=0; i<pixels.length; i+=4) {
                if (pixels[i] < 220 || pixels[i+1] > 105 || pixels[i+2] < 72) continue;
                const y = Math.floor(i / (4 * innerWidth));
                if (++count[y] < 6) continue; // Ignore isolated JPEG fringe pixels.
                first = Math.min(first,y);
                last = y;
              }
              return {top:box.top, bottom:box.bottom, above, below, first, last};
            }, shot.toString('base64'));
            check(bounds.top >= bounds.above-1 && bounds.bottom <= bounds.below+1 &&
              (!supported || (bounds.last > bounds.first && bounds.first >= bounds.top-2 && bounds.last <= bounds.bottom+2)),
              tag + name + ' contact mark stays between heading and email ' + JSON.stringify(bounds));
          }
        }
        if (mobile && supported) {
          // Repeat a toolbar collapse and reversal. The CSS surface must follow the
          // browser without ever clearing the WebGL buffer between two frames.
          const resize = await canvas.evaluate(async el => {
            const home = el.closest('[data-home-page]');
            const tick = () => new Promise(resolve => requestAnimationFrame(resolve));
            const samples = [];
            scrollTo({top:0,behavior:'instant'});
            await tick(); await tick(); await tick();
            let clears = 0;
            const observer = new MutationObserver(records => { clears += records.length; });
            observer.observe(el,{attributeFilter:['width','height']});
            try {
              for (const height of [806,765,787,844]) {
                home.style.setProperty('--screen-height',height+'px');
                await tick(); await tick(); await tick();
                samples.push(el.clientHeight);
              }
              return {clears,samples,ready:el.dataset.at === home.querySelector('[data-ribbon]').dataset.time};
            } finally {
              observer.disconnect();
              home.style.removeProperty('--screen-height');
            }
          });
          check(resize.clears === 0 && resize.ready && new Set(resize.samples).size === 4,
            tag + 'toolbar resizing preserves the active drawing buffer ' + JSON.stringify(resize));
          await screenshot('resized-intro');
        }
        // A software renderer can pass the WebGL checks while the fallback
        // is unreadable. Exercise the real context-loss listener as well.
        if (supported) await canvas.dispatchEvent('webglcontextlost');
        await page.locator('[data-ribbon][data-render="still"]').waitFor({state:'attached'});
        for (const [name,time] of projects.slice(mobile ? 0 : 4)) {
          await root.evaluate((el,progress)=>{
            const span = el.offsetHeight - el.querySelector('.wd-frame').offsetHeight;
            scrollTo({top:scrollY + el.getBoundingClientRect().top + span*progress,behavior:'instant'});
          }, time / duration);
          const title = frame.locator('[data-project-scene="'+name+'"] h2');
          await title.waitFor({state:'visible'});
          if (time < projects[4][1]) {
            const fits = await title.evaluate(async el=>{
              const photo = document.querySelector('.wd-visual[data-still="photo"] picture');
              if (!photo) return false;
              const style = getComputedStyle(photo, '::after');
              const image = new Image();
              image.src = style.backgroundImage.slice(5,-2);
              await image.decode();
              // Embedded devices in the portrait stills span 31–88% of the image.
              const y = parseFloat(style.top), h = parseFloat(style.height);
              const scene = el.closest('.wd-case');
              return y + h*.30 > scene.querySelector('p').getBoundingClientRect().bottom &&
                y + h*.89 < scene.querySelector('.wd-view').getBoundingClientRect().top;
            });
            check(fits, tag + name + ' fallback device clears the text and project links');
            if (name === 'bunyan' || name === 'classic') await screenshot('fallback-'+name);
            continue;
          }
          const readable = await title.evaluate(el=>{
            const background = getComputedStyle(document.querySelector('.wd-visual'));
            const colors = [background.backgroundColor,...(background.backgroundImage.match(/rgb\([^)]+\)/g)||[])];
            const luminance = value => value.match(/[\d.]+/g).slice(0,3).reduce((sum,v,i)=>{
              const c=Number(v)/255;
              return sum + [0.2126,0.7152,0.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
            },0);
            const ink=luminance(getComputedStyle(el).color);
            return background.backgroundImage.includes('radial-gradient') &&
              colors.every(color=>(ink+.05)/(luminance(color)+.05)>=4.5);
          });
          check(readable,tag + name + ' has readable fallback project text');
          if(name==='naranj')await screenshot('fallback-project');
        }
        if (mobile) {
          const slot = page.locator('#start-a-project .wd-sign-slot');
          await slot.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
          await page.locator('.wd-visual[data-still="paper"]').waitFor({state:'attached'});
          check(await slot.evaluate(el=>getComputedStyle(el).backgroundImage.includes('mobile-contact.webp')),
            tag + 'fallback logo travels in the contact grid');
          await screenshot('fallback-contact');
        }
        await page.locator('#services').evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}));
        const dark = page.locator('.wd-visual[data-still="dark"]');
        await dark.waitFor({state:'attached'});
        check(await dark.evaluate(el=>getComputedStyle(el).backgroundImage.includes('radial-gradient')),
          tag + 'retains a dark background behind services without WebGL');
        report.interactions.push(tag + 'fallback project contrast and service background without WebGL');
      } catch (error) {
        report.failures.push('Ribbon ' + width + ': ' + error.message);
      } finally {
        await context.close();
      }
    }
  } finally {
    if (runner !== browser) await runner.close();
  }
};
