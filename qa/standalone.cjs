const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createMiniflare } = require('./miniflare-compat.cjs');
const { config } = require('../scripts/cloudflare-config.cjs');
const root = path.resolve(__dirname, '..');
async function main() {
  assert.throws(() => config({}), /ACCOUNT_ID/);
  const inputs = { CLOUDFLARE_ACCOUNT_ID: 'a'.repeat(32), CLOUDFLARE_D1_DATABASE_ID: '11111111-2222-4333-8444-555555555555' };
  assert.equal(config(inputs).routes, undefined);
  assert.equal(config(inputs).vars.CONTACT_EMAIL_ENABLED, 'false');
  assert.equal(config(inputs).keep_vars, true, 'Dashboard-defined Turnstile and contact variables must survive deploys');
  const production = config({ ...inputs, DEPLOY_CUSTOM_DOMAINS: 'true' });
  assert.equal(production.vars.CONTACT_EMAIL_ENABLED, undefined, 'Unset GitHub CI contact variable must not disable live email');
  assert.equal(production.vars.TURNSTILE_SITE_KEY, undefined, 'Unset GitHub CI Turnstile variable must not replace dashboard key');
  assert.equal(config({ ...inputs, DEPLOY_CUSTOM_DOMAINS: 'true', CONTACT_EMAIL_ENABLED: 'true' }).vars.CONTACT_EMAIL_ENABLED, 'true');
  assert.equal(config({ ...inputs, DEPLOY_CUSTOM_DOMAINS: 'true' }).routes.length, 2);
  assert.throws(() => config({ ...inputs, CONTACT_EMAIL_ENABLED: 'yes' }), /true or false/);
  const runtime = createMiniflare({
    modules: true, scriptPath: path.join(root, 'dist/worker/index.js'), compatibilityDate: '2026-07-01',
    assets: { directory: path.join(root, 'dist/client'), binding: 'ASSETS', routerConfig: { has_user_worker: true, invoke_user_worker_ahead_of_assets: true }, assetConfig: { html_handling: 'drop-trailing-slash', not_found_handling: '404-page' } },
    d1Databases: ['DB'], bindings: { DEPLOYMENT_STAGE: 'production', CONTACT_FORM_SECRET: 'local-only-test-secret-32-characters-long', CONTACT_EMAIL_ENABLED: 'false', TURNSTILE_SITE_KEY: 'local-public-only', TURNSTILE_SECRET_KEY: 'local-secret-only' },
    outboundService: request => {
      if (request.url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
        return Response.json({ success: true, action: 'project-brief', hostname: 'wdmarketing.co.uk' });
      }
      throw new Error('Unexpected external provider call');
    },
  });
  try {
    assert.equal((await runtime.dispatchFetch('https://wdmarketing.co.uk/api/health')).status, 503);
    const db = await runtime.getD1Database('DB');
    for (const file of fs.readdirSync(path.join(root, 'drizzle')).filter(x => x.endsWith('.sql')).sort()) {
      for (const sql of fs.readFileSync(path.join(root, 'drizzle', file), 'utf8').split('--> statement-breakpoint').filter(x => x.trim())) await db.prepare(sql).run();
    }
    const health = await runtime.dispatchFetch('https://wdmarketing.co.uk/api/health');
    assert.equal(health.status, 200); assert.equal((await health.json()).form, true);
    const urls = [...fs.readFileSync(path.join(root, 'dist/client/sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(x => x[1]);
    for (const url of urls) {
      const response = await runtime.dispatchFetch(url, { redirect: 'manual' });
      assert.equal(response.status, 200, url); assert.equal(response.headers.get('x-robots-tag'), null, url);
      assert.match(await response.text(), /<html/);
    }
    const webDesignResponse = await runtime.dispatchFetch('https://wdmarketing.co.uk/services/web-conversion');
    assert.equal(webDesignResponse.status, 200);
    const webDesignHtml = await webDesignResponse.text();
    const heading = html => (html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").replace(/<[^>]*>/g,"").trim();
    assert.equal(heading(webDesignHtml), "Web design for London businesses.");
    assert.match(webDesignHtml, /href="\/services\/ecommerce-web-design"/);
    assert.match(webDesignHtml, /href="\/contact\?service=website"/);
    const shop = await runtime.dispatchFetch('https://wdmarketing.co.uk/services/ecommerce-web-design');
    assert.equal(shop.status, 200);
    const shopHtml = await shop.text();
    assert.equal(heading(shopHtml), "Ecommerce web design for UK shops.");
    assert.match(shopHtml, /href="\/contact\?service=ecommerce"/);
    assert.match(shopHtml, /href="\/work\/exp-auto-parts"/);
    assert.match(shopHtml, /href="\/insights\/ecommerce-website-cost-uk"/);
    assert.match(shopHtml, /"@type":"Service"/);
    assert.match(shopHtml, /rel="canonical" href="https:\/\/wdmarketing.co.uk\/services\/ecommerce-web-design"/);
    assert.match(webDesignHtml, /Website redesign (?:&amp;|&) SEO migration/i);
    assert.match(webDesignHtml, /href="\/work\/stone-pro-worktops"/);
    assert.match(webDesignHtml, /href="\/work\/exp-auto-parts"/);
    assert.match(webDesignHtml, /href="\/work\/mb-legacy-roofing"/);
    assert.match(webDesignHtml, /href="\/insights\/landing-page-before-more-ad-spend"/);
    assert.match(webDesignHtml, /href="\/services\/seo"/);
    assert.match(webDesignHtml, /Will I own the website/i);
    assert.match(webDesignHtml, /without damaging SEO/i);
    const rules = fs.readFileSync(path.join(root, 'public/_redirects'), 'utf8').split(/\r?\n/).map(x => x.trim()).filter(x => x && !x.startsWith('#'));
    for (const rule of rules) {
      const [from, to, status] = rule.split(/\s+/);
      const response = await runtime.dispatchFetch('https://wdmarketing.co.uk' + from.replace('*', 'migration-check') + '?utm_source=qa', { redirect: 'manual' });
      assert.equal(response.status, Number(status), from);
      assert.equal(response.headers.get('location'), 'https://wdmarketing.co.uk' + to + '?utm_source=qa', from);
      assert.equal((await runtime.dispatchFetch(response.headers.get('location'), { redirect: 'manual' })).status, 200, to);
    }
    const www = await runtime.dispatchFetch('https://www.wdmarketing.co.uk/contact?ref=test', { redirect: 'manual' });
    assert.equal(www.status, 308); assert.equal(www.headers.get('location'), 'https://wdmarketing.co.uk/contact?ref=test');
    assert.equal((await runtime.dispatchFetch('https://wd-marketing.example.workers.dev/')).headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.equal((await runtime.dispatchFetch('https://wdmarketing.co.uk/does-not-exist')).status, 404);
    assert.equal((await runtime.dispatchFetch('https://wdmarketing.co.uk/api/unknown')).status, 404);
    const home = fs.readFileSync(path.join(root, 'dist/client/index.html'), 'utf8');
    const resources = [...new Set([...home.matchAll(/(?:src|href)="(\/_next\/static\/[^"?#]+)[^"]*"/g)].map(x => x[1]))];
    assert.ok(resources.length > 0);
    for (const resource of resources) assert.equal((await runtime.dispatchFetch('https://wdmarketing.co.uk' + resource)).status, 200, resource);
    // Real Safari sessions may hold HTML from the preceding deployment.
    // Historical CSS hashes must remain fetchable after the new Worker deploys.
    const legacyCss = await runtime.dispatchFetch('https://wdmarketing.co.uk/_next/static/css/516b8c03cb8f3e95.css');
    assert.equal(legacyCss.status, 200, 'Previous release stylesheet must not become 404');
    assert.match(legacyCss.headers.get('content-type') || '', /text\/css/i);
    assert.ok((await legacyCss.text()).length > 1000, 'Previous stylesheet should contain actual CSS');

    const data = { requestId: '80000000-0000-4000-8000-000000000001', service: 'SEO', budget: 'Not sure', name: 'Migration Test', email: 'client@example.test', message: 'A synthetic local migration verification enquiry.', turnstileToken: 'valid-local-test-token' };
    const response = await runtime.dispatchFetch('https://wdmarketing.co.uk/api/contact', { method: 'POST', headers: { origin: 'https://wdmarketing.co.uk', 'content-type': 'application/json', 'cf-connecting-ip': '192.0.2.10' }, body: JSON.stringify(data) });
    assert.equal(response.status, 200); assert.equal((await response.json()).ok, true);
    assert.equal((await db.prepare('SELECT COUNT(*) n FROM contact_enquiries').first()).n, 1);
    assert.equal((await db.prepare('SELECT COUNT(*) n FROM contact_email_outbox').first()).n, 0);
    console.log(`PASS standalone: ${urls.length} pages, ${rules.length} redirects, ${resources.length} assets; 404s, www, noindex, D1 health, web-design SEO proof and form persistence.`);
  } finally { await runtime.dispose(); }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
