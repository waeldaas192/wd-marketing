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
  const duration = 19.5;
  const samples = [
    ['intro', 0],
    ['passage', 4.4],
    ['stone', 9.4, 'stone-pro-worktops'],
    ['exp', 15.44, 'exp-auto-parts'],
    ['contact', 19.48],
    ['reverse', 9.4, 'stone-pro-worktops']
  ];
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
        const root = page.locator('[data-ribbon]');
        const frame = root.locator('.wd-frame');
        const canvas = frame.locator('canvas');
        await frame.waitFor({state:'visible'});
        await frame.locator('h1').waitFor({state:'visible'});
        check(await page.locator('main h1').count() === 1, tag + 'single HTML headline');
        check(await canvas.count() === 1, tag + 'one scene canvas');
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
        await page.locator('main').evaluate(el => Promise.all(el.getAnimations()
          .filter(a => a.id === 'wd-route-enter').map(a => a.finished.catch(() => {}))));
        for (const [name, time, project] of samples) {
          const range = await root.evaluate((node, progress) => {
            const travel = node.offsetHeight - node.querySelector('.wd-frame').offsetHeight;
            const top = scrollY + node.getBoundingClientRect().top + travel * progress;
            scrollTo({top, behavior:'instant'});
            return travel;
          }, time / duration);
          if (range <= 0 && !supported) {
            await page.screenshot({path:path.join(out, 'ribbon-' + width + '-fallback.jpg'), quality:92});
            break;
          }
          check(range > 0, tag + 'positive scroll distance');
          await page.waitForFunction(target => {
            const value = document.querySelector('[data-ribbon]')?.dataset.time;
            return value != null && value !== '' && Math.abs(Number(value) - target) < .06;
          }, time).catch(async err => {
            const debug = await root.evaluate(node => ({time: node.dataset.time, offset:scrollY,
              top:node.getBoundingClientRect().top, height:node.offsetHeight,
              stage: node.querySelector('.wd-frame').offsetHeight, render:node.dataset.render}));
            throw new Error(name + ' at ' + time + ' ' + JSON.stringify(debug) + ' ' + err.message);
          });
          const state = await frame.evaluate(el => {
            const box = el.getBoundingClientRect();
            const root = el.closest('[data-ribbon]');
            return {time:root.dataset.time, renderer:root.dataset.render,
              painted:el.querySelector('canvas')?.dataset.at,
              pinned:Math.abs(box.top) < 2 && box.bottom <= innerHeight + 2,
              fits:box.left >= -1 && box.right <= innerWidth + 1 &&
                document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1};
          });
          console.log(tag + name, state);
          check(state.pinned && state.fits, tag + name + ' fits the viewport without overflow');
          check(!supported || (state.renderer === 'webgl' && state.painted === state.time),
            tag + name + ' paints the current scroll position in WebGL');
          if (project) {
            const link = frame.locator('a[href="/work/' + project + '"]:visible');
            await link.waitFor({state:'visible'});
            // Playwright performs all hit tests but sends no click or navigation.
            if (mobile) await link.tap({trial:true});
            else await link.click({trial:true});
          }
          await page.screenshot({path:path.join(out, 'ribbon-' + width + '-' + name + '.jpg'), quality:94});
        }
        report.interactions.push(tag + (supported ? 'WebGL 2 scroll, project links and reversal' : 'fallback layout'));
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
