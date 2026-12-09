# ZoomInfo for Make

Search and enrich ZoomInfo company, contact and Scoop data from your Make scenarios, using ZoomInfo's current GTM API (v1).

## Connect your account

1. Add any ZoomInfo module to a scenario and click **Create a connection**.
2. Click **Save**. A ZoomInfo sign-in window opens.
3. Sign in with your own ZoomInfo username and password and approve access.

That's all. You don't need a client ID, a client secret or an API key. The connection uses your ZoomInfo permissions, so a module can only return data your ZoomInfo account is entitled to. If a module fails with a scope or entitlement error, ask your ZoomInfo administrator to check your access.

## Modules

| Module | What it does | Credits |
| --- | --- | --- |
| **Search Companies** | Find companies by firmographic, location, technology and funding criteria. Returns ZoomInfo company IDs. | None |
| **Search Contacts** | Find contacts by role, seniority, company and location. Returns contact IDs and what data ZoomInfo holds for each. | None |
| **Search Scoops** | Find Scoops that match your criteria. | None |
| **Enrich Company** | Full company record, matched by ID, name, website, ticker, phone, address or IP. | One per matched record* |
| **Enrich Contact** | Full contact record including email and phone where your plan allows. | One per matched record* |
| **Enrich Hierarchy** | A company's parentage and family tree. | One per matched record* |
| **Enrich Hashtags** | Hashtags (technologies, keywords, categories) for a company. | One per enriched company |
| **Enrich Scoops** | The Scoops for a company. | One per enriched company |
| **Get Company Lookalikes** | Companies similar to a reference company, ranked by similarity. | No credit use seen in testing; ZoomInfo doesn't state it |
| **Get Contact Lookalikes** | People similar to a reference contact, optionally within one company. | No credit use seen in testing; ZoomInfo doesn't state it |
| **Lookup Data** | Turn ZoomInfo's controlled values (countries, industries, technologies…) into the IDs search filters expect. | No credit use seen in testing; ZoomInfo doesn't state it |
| **List Enrich Fields** | The input or output fields an entity's enrich endpoint offers, and whether you can access them. | No credit use seen in testing; ZoomInfo doesn't state it |
| **Get API Usage** | Your current API usage and limits. | No credit use seen in testing; ZoomInfo doesn't state it |
| **Make an API Call** | Call any ZoomInfo GTM API endpoint this app doesn't wrap yet. | Depends on the endpoint |

\* Unless the record is already under management in your ZoomInfo account. No credit is charged for a "no match" or an error. Credit figures come from ZoomInfo's API documentation; your plan's own terms apply. See [Credit Usage and Limits](https://docs.gtm.ai/docs/credit-usage-and-limits).

## A cheap way to build a prospecting scenario

Search modules cost nothing, so find first and enrich second:

1. **Search Companies** or **Get Company Lookalikes** to build a list of company IDs.
2. **Search Contacts** to find the right people at those companies.
3. Check the availability fields (for example *Has Email*) on each contact.
4. **Enrich Contact** only for the contacts worth a credit.

Where a module has an **ID Finder** button, it looks up a company, person or Scoop by name using a search, which uses no credit.

## Good to know

- **Output fields are required for enrich.** Pick the fields you want returned. Narrowing them makes the output easier to map but does not reduce the credit cost.
- **Search results are capped.** ZoomInfo returns at most 100 records per page and limits how many pages you can walk. Narrow your criteria for large lists.
- **Rate limits.** If ZoomInfo throttles a request, the error shows which window was hit and how long to wait. **Get API Usage** shows your account's current usage and limits.
- **Lookalike modules** need the *recommendations* permission on your ZoomInfo account. If you get a "missing scope" error, your ZoomInfo administrator can enable it.

## Not included

This app has actions and searches only. There are no triggers (for example "watch updated records"), and it covers the GTM API only, not ZoomInfo's older Enterprise API.

## Reference

- [ZoomInfo API documentation](https://docs.gtm.ai/reference/api-overview)
