const { chromium } = require("playwright");

const seeds = [56, 57, 58, 59, 60, 61, 62, 63, 64, 65];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let grandTotal = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url, { waitUntil: "networkidle" });

    // Grab all the visible text on the page, then pull out every number in it.
    // (The page renders the table via JS, so we wait for networkidle above.)
    const bodyText = await page.evaluate(() => document.body.innerText);

    const numbers = bodyText
      .split(/\s+/)
      .filter((tok) => /^-?\d+(\.\d+)?$/.test(tok))
      .map(Number);

    const seedTotal = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed}: ${numbers.length} numbers, subtotal = ${seedTotal}`);

    grandTotal += seedTotal;
  }

  await browser.close();

  console.log(`GRAND TOTAL = ${grandTotal}`);
})();
