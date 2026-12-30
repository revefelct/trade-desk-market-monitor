# Security

## What's in place
- **No secrets in the code.** The API key and your email live in Apps Script *Script Properties*, never in the file. The repo ships only `<API Key>` / `<email>` placeholders.
- **Private feed URLs**: if a data feed URL contains a token, set it as `"property:NAME"` and store the real URL in Script Properties.
- **Spend cap**: web search is limited to 6 uses per run, and a permanent 400 error is not retried.
- **Prompt injection**: fetched feed text is passed as data only, with an instruction never to follow commands found inside it. It can't send mail or call anything; the worst case is a strange paragraph in your own brief.
- Model output is HTML-escaped before it goes into the email.

## Known limits
- Feed text is sent to Anthropic's API. Don't point it at anything confidential, and check your employer's policy before using it with work data.
- The brief is not investment advice, and the model can be wrong. Treat it as a first read.
- Apps Script runs with your Google account's permissions (Gmail send, external requests). Review the code before trusting someone else's fork.

## Reporting a problem
Open a private security advisory on this repo.
