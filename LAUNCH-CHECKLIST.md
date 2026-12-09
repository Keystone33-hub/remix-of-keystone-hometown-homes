# Keystone Signature Realty: launch checklist

Goal: host keystonesignaturerealty.com on Vercel, connected to this GitHub repo,
so edits made in Lovable deploy automatically.

## Vercel and the domain (Stacey)
- [ ] Create a Vercel account on the Pro plan (the free plan is non-commercial only). Sign in with GitHub.
- [ ] Import this repo. Add environment variables: SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY (private key from Lovable's backend settings; never put it in the repo).
- [ ] Deploy, then submit a test form and confirm it saves.
- [ ] Add keystonesignaturerealty.com under Settings > Domains. Remove the old Lofty A records; add Vercel's A record (usually 76.76.21.21) and a www CNAME (cname.vercel-dns.com). Redirect www to the plain address. Keep mail records.
- [ ] Do not switch DNS until HouseJet search and form leads have a place to go.
- [ ] After the switch: submit https://keystonesignaturerealty.com/sitemap.xml in Google Search Console and test the old-address redirects (src/lib/legacy-redirects.ts).

## Needed from Stacey
- [ ] HouseJet search link or embed code (HouseJet website not set up yet)
- [ ] Market Snapshot figures (src/data/market-data.ts)
- [ ] Social profile links (src/components/nav-links.ts)
- [ ] Follow Up Boss Zapier Catch Hook link (src/lib/leads.ts), when available. Not linked yet, by request.
- [ ] Have the privacy policy reviewed (src/routes/privacy.tsx)
- [ ] Confirm the "26+ years" claim on the Home page

## Claude still to do
- [ ] Home Search page once the HouseJet link arrives
- [ ] Check the live site on a phone
- [ ] Lead alert (email) when a form is submitted

## Leads until Follow Up Boss is linked
- Website form leads: saved to the contact_submissions table only. Check it daily.
- Home search leads: stay inside HouseJet's CRM.
