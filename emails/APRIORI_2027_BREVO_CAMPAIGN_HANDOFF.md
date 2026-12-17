# APRIORI / Brevo campaign handoff

**Campaign status:** DRAFT / REVIEW ONLY. **DO NOT SEND OR SCHEDULE** until explicitly authorized by Polis.

## Complete 2027 seminar campaign

- **Template:** `emails/apriori-2027-all-seminars.html`
- **Brevo internal campaign name:** `APRIORI | 2027 Complete Seminar Programme | Draft`
- **Subject:** `Apriori 2027 | Ο πλήρης κατάλογος 47 σεμιναρίων`
- **Preview text:** `47 σεμινάρια σε 6 θεματικές, με ημερομηνίες, διάρκεια, τιμές και επιχορήγηση ΑνΑΔ.`
- **From name:** `Apriori Management Training` (proposed)
- **From address:** `info@apriori.co` (proposed; must be verified/authorized as a sender in Brevo)
- **Reply-to:** `info@apriori.co` (proposed)
- **Recipients:** Do not select or send until the approved marketing-consent list is confirmed.
- **Language:** Greek.
- **Design:** responsive, table-based, plum/burgundy, gold and cream to match the website.

## Content verification

- 47 seminar entries across six 2027 thematic groups.
- 40 confirmed dates; 7 entries explicitly marked `Ημερομηνία προς ανακοίνωση`.
- Every seminar includes an individual landing-page URL, training hours, full price, conditional net cost after ΑνΑΔ grant and grant amount.
- The grant disclaimer clarifies eligibility and approval.
- 47 unique seminar detail URLs; campaign tracking query parameters are provided.
- Footer includes contact details, postal address and Brevo `{{ unsubscribe }}` and `{{ mirror }}` tags.
- This is a fixed snapshot of the catalogue; any website changes after this version require re-exporting/reviewing the email.
- The preview/download is hosted **only on staging**:
  - https://apriori-training-preview.onrender.com/review/newsletters/all
  - https://apriori-training-preview.onrender.com/review/newsletters/all.html

## How to save as an unsent campaign draft in Brevo

1. Open Brevo > Marketing > Campaigns > Create Campaign > Email.
2. Enter the proposed internal name, subject and preview text above, and verify sender/reply-to.
3. At the Design step choose **Start from scratch > HTML custom code**, then paste the entire HTML source (or use the HTML import workflow supported in your account). Do not use a generic drag-and-drop HTML block for the whole campaign.
4. Save the design and **leave the campaign as a draft**.
5. Preview on desktop/mobile and send a **test email to an internal approved recipient only** after separate authorization. Do not select the live contacts list or schedule the campaign during the review stage.

## Required before real sending

- The domain `www.apriori.co` must resolve to the **new** website and all 47 individual seminar links must work.
- Confirm dates, hours, fees, terms and ΑνΑΔ subsidy claims still match the approved catalogue.
- Sender/domain authentication SPF/DKIM/DMARC and account-level sending permissions are checked in Brevo.
- Confirm approved contacts list, lawful marketing consent, unsubscribe flow and suppression list.
- Check responsive rendering and that Brevo resolves the `{{ unsubscribe }}` and `{{ mirror }}` placeholders.
- Request Polis' explicit written approval before sending.

**Stripe is not required for this informational campaign**; the website can receive enquiries through email.
