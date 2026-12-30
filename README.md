# PM Trade Desk Market Monitor

A morning market brief for a portfolio manager, written by Claude (with live web search) and emailed to you from a free Google Apps Script. This is the monitor I built for myself. It is also a template: change the settings at the top of the script to plug in your own assets, assumptions, interests and data feeds, and you get the same format back about **your** markets.

## What lands in your inbox

- **Politics & Geopolitics:** market-moving items only
- **Markets & Commodities:** one line per asset, with level, % change, driver and a technical or positioning detail
- **Today's Calendar:** scheduled events, sorted by time (ET)
- **Upcoming Catalysts:** the next few weeks of dated events
- **Macro Outlook:** regime, opportunity, risk and a one-line verdict

The wording adapts to the time of day (U.S. premarket, regular hours, or after the close).

## Make it yours

Open `MarketMonitor.js`. Everything personal lives in the `SETTINGS` block at the top. You never need to touch the rest.

| Setting | What it does | Example |
|---|---|---|
| `titleLine1`, `titleLine2` | Name in the email header and subject | `"Credit Desk"`, `"Morning Note"` |
| `audience` | Who the note is written for | `"a credit PM covering high yield"` |
| `assets` | The assets covered, one line each | 10Y Treasury, Bitcoin, copper, USD/JPY |
| `newsFocus` | What counts as news in the first section | `"Fed speakers, bank earnings, credit spreads"` |
| `catalystFocus`, `catalystDays` | What the look-ahead section prioritizes, and how far ahead | `14` days |
| `myAssumptions` | Your own views and watchlist, one sentence each | `"I think the curve keeps steepening."` |
| `customInstructions` | Extra rules for the writer | `"Always mention the 2s10s curve."` |
| `dataFeeds` | Your own live data (a price API, RSS feed, or a published Google Sheet as CSV) | `{ name: "Watchlist", url: "https://…/feed.csv" }` |

Example:

```js
assets: [
  { name: "10Y Treasury", level: "[exact yield]" },
  { name: "Bitcoin",      level: "$[price]" },
  { name: "Copper",       level: "$[price]" }
],
myAssumptions: ["I am watching regional banks for credit stress."],
dataFeeds: [{ name: "My watchlist", url: "https://example.com/watchlist.csv" }]
```

The model also searches the web, so your assumptions and feeds are added on top of live news, not instead of it.

## Setup (about 10 minutes)

1. Go to [script.google.com](https://script.google.com), click **New project**, and paste the contents of `MarketMonitor.js` over the default code.
2. Click **Project Settings** (gear icon) → **Script Properties** → **Add script property**, and add:

   | Property | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | `<API Key>` from the [Anthropic Console](https://console.anthropic.com) |
   | `PRIMARY_RECIPIENT` | `<email>`, the address that receives the brief |

3. Run `debugClaude` once to check that a brief comes back. Approve the permissions when asked (it connects to an external service and sends email from your Gmail).
4. Run `sendMarketBrief` once to send a test email.
5. Click the clock icon (**Triggers**) → **Add Trigger** → function `sendMarketBrief`, **Time-driven**, **Day timer**, and pick your hour.

## Keep your key out of the code

Never paste your API key or email into `MarketMonitor.js`. Keep them in Script Properties only, so the code stays safe to share.

## Cost

Each run makes one Claude API call with web search. Check Anthropic's pricing for the model set in `MODEL`.

## Disclaimer

For information only. Not financial advice. The output is AI-generated from web search and your inputs, and it can be wrong. Verify anything before you act on it.
