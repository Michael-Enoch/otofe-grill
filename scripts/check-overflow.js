(async()=>{
  const pw = await import('playwright');
  const sizes = [
    { w: 375, h: 812, name: 'iPhoneX' },
    { w: 360, h: 800, name: 'Android' },
    { w: 768, h: 1024, name: 'Tablet' },
    { w: 1440, h: 900, name: 'Desktop' },
  ];
  const url = 'http://localhost:5173';
  const browser = await pw.chromium.launch({ headless: true });
  const context = await browser.newContext();
  for (const s of sizes) {
    const page = await context.newPage();
    await page.setViewportSize({ width: s.w, height: s.h });
    await page.goto(url, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
      bodySw: document.body.scrollWidth
    }));
    const hasOverflow = overflow.sw > overflow.iw || overflow.bodySw > overflow.iw;
    console.log(`${s.name}: inner=${s.w} docScroll=${overflow.sw} bodyScroll=${overflow.bodySw} overflow=${hasOverflow}`);
    // If overflow found, collect top 10 widest elements
    if (hasOverflow) {
      const offenders = await page.evaluate(() => {
        const all = Array.from(document.querySelectorAll('*'));
        return all.map((el) => {
          const r = el.getBoundingClientRect();
          return { tag: el.tagName.toLowerCase(), cls: el.className || '', w: Math.round(r.width), text: (el.textContent||'').trim().slice(0,60) };
        }).sort((a,b)=>b.w-a.w).slice(0,10);
      });
      console.log('Offenders:', offenders);
    }
    await page.close();
  }
  await browser.close();
})();
