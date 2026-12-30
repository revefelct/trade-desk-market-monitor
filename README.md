# Trade Desk Market Monitor ("The Edge")

A Google Apps Script that emails you a morning market brief written for a portfolio manager. It asks Claude (with web search) for a structured note, cleans up the output, and sends it as a formatted HTML email through your Gmail.

Sections in the email:
- **Politics & Geopolitics**: market-moving items only
- **Markets & Commodities**: S&P 500, Nasdaq, Dow, EUR/USD, WTI crude, gold
- **Today's Calendar**: sorted by time (ET)
- **Upcoming Catalysts**: the next 21 days
- **Macro Outlook**: regime, opportunity, risk and a one-line verdict

The wording adapts to the time of day (U.S. premarket, regular hours, or after the close).

## Setup (about 10 minutes)

1. Go to [script.google.com](https://script.google.com), click **New project**, and paste the contents of `TheEdge.js` over the default code.
2. Click **Project Settings** (gear icon) → **Script Properties** → **Add script property**, and add:
   | Property | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | `<API Key>` from the [Anthropic Console](https://console.anthropic.com) |
   | `PRIMARY_RECIPIENT` | `<email>`, the address that receives the brief |
3. Run `debugClaude` once to check that the brief comes back. Approve the permissions when asked (it needs to connect to an external service and send email from your Gmail).
4. Run `sendEdgeBrief` once to send a test email.
5. Click the clock icon (**Triggers**) → **Add Trigger** → function `sendEdgeBrief`, **Time-driven**, **Day timer**, and pick your hour.

## Keep your key out of the code

Never paste your API key or email into `TheEdge.js`. Keep them in Script Properties only, so the code stays safe to share.

## Settings

Near the top of `TheEdge.js`:
- `TIMEZONE`: the timezone shown in the email header
- `MODEL`: the Claude model used (a smaller model keeps cost low)

## Cost

Each run makes one Claude API call with web search. Check Anthropic's pricing for your model.

## Disclaimer

For information only. Not financial advice. The output is AI-generated from web search and can be wrong, so verify anything before you act on it.
