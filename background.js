chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "SCRAPE_URLS") {
    (async () => {
      try {
        const { urls, itemSel, titleSel, priceSel } = msg.payload;
        const out = [];
        for (const u of urls) {
          const html = await fetch(u, { credentials: "omit" }).then(r => r.text());
          const doc = new DOMParser().parseFromString(html, "text/html");
          const $$ = (sel, root = doc) => Array.from(root.querySelectorAll(sel));
          const pick = (el, sel) => sel ? el.querySelector(sel)?.textContent?.trim() ?? "" : el.textContent?.trim() ?? "";
          $$(itemSel).forEach(el => out.push({
            title: pick(el, titleSel),
            price: pick(el, priceSel),
            url: u
          }));
          // be polite to servers (tiny delay)
          await new Promise(r => setTimeout(r, 120));
        }
        sendResponse(out);
      } catch (e) {
        sendResponse({ __error: e.message || String(e) });
      }
    })();
    // keep message channel open for async sendResponse
    return true;
  }
});
