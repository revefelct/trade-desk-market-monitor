// Runs the Apps Script locally with Google's services faked, so the prompt builder,
// the fallback brief and the email renderer are tested without an account or API key.
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path'), assert = require('node:assert/strict');

function load(extra) {
  const ctx = {
    Logger: { log() {} }, Utilities: { formatDate: () => '9', sleep() {} }, PropertiesService: {}, GmailApp: {},
    UrlFetchApp: { fetch: () => ({ getResponseCode: () => 200, getContentText: () => 'AAPL,190\nMSFT,410' }) }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'MarketMonitor.js'), 'utf8') + extra, ctx);
  return ctx.out;
}
let n = 0; const ok = (name, fn) => { fn(); n++; console.log('ok -', name); };

ok('default settings: every asset is required and listed in order', () => {
  const { p } = load('var out={p:promptBrief("Wed","7:00 AM","U.S. premarket")};');
  const names = ['S&P 500', 'Nasdaq', 'Dow Jones', 'EUR/USD', 'WTI Crude', 'Gold'];
  let last = -1; for (const a of names) { const i = p.indexOf('- ' + a + ' · '); assert.ok(i > last, a); last = i; }
  assert.match(p, /ALL 6 assets/);
});

ok('custom assets, assumptions, instructions, feeds and lookahead reach the prompt', () => {
  const { p } = load(`SETTINGS.assets=[{name:"10Y UST",level:"[yield]"},{name:"Bitcoin",level:"$[price]"}];
    SETTINGS.myAssumptions=["I am watching regional banks."]; SETTINGS.customInstructions=["Mention 2s10s."];
    SETTINGS.dataFeeds=[{name:"Watchlist",url:"http://x"}]; SETTINGS.catalystDays=14;
    var out={p:promptBrief("Wed","7:00 AM","U.S. premarket")};`);
  for (const s of ['ALL 2 assets', '- 10Y UST · [yield]', '- Bitcoin · $[price]', 'regional banks', 'Mention 2s10s', 'AAPL,190', '14 calendar days'])
    assert.ok(p.includes(s), s);
  assert.ok(!p.includes('S&P 500'));
});

ok('a failing data feed is skipped, not fatal', () => {
  const { p } = load(`UrlFetchApp.fetch=function(){throw new Error("down")}; SETTINGS.dataFeeds=[{name:"X",url:"http://x"}];
    var out={p:promptBrief("Wed","7:00 AM","U.S. premarket")};`);
  assert.ok(p.includes('[MACRO OUTLOOK]') && !p.includes('PROVIDED DATA'));
});

ok('fallback brief follows the configured assets', () => {
  const { fb } = load('SETTINGS.assets=[{name:"Copper",level:"$"}]; var out={fb:fallbackBrief()};');
  assert.ok(fb.includes('- Copper · unavailable') && !fb.includes('__ASSETS__') && !fb.includes('Gold'));
});

ok('email renders every section, the title, and sorts the calendar by time', () => {
  const { html } = load(`var b=["[POLITICS & GEOPOLITICS]","- Tariffs · a · b","[MARKETS & COMMODITIES]","- Gold · 1 · 2 · 3 · 4",
    "[TODAY'S CALENDAR]","- 2:00pm ET · FOMC minutes · x · y","- 8:30am ET · CPI · x · y","[UPCOMING CATALYSTS]","- Jan 5 · NFP · z",
    "[MACRO OUTLOOK]","- Regime: risk-on · VIX 15 · SPX above 200MA · breadth","- Opportunity: a · b","- Risk: c · d","- Verdict: Buying environment."].join("\\n");
    var out={html:buildEmail("Wed, Dec 30","7:00 AM",b)};`);
  for (const s of ['PM Trade Desk', 'Market Monitor', 'Tariffs', 'FOMC minutes', 'NFP', 'Buying environment.']) assert.ok(html.includes(s), s);
  assert.ok(html.indexOf('CPI') < html.indexOf('FOMC minutes'), 'calendar sorted earliest first');
});

console.log(n + ' checks passed');
