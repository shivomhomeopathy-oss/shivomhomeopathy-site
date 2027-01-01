# Shivom Homoeopathy Clinic Website

This is a static, responsive multi-page website built with HTML, CSS and vanilla JavaScript.

## Run locally in VS Code

1. Open the `shivom-homoeopathy` folder in VS Code.
2. Install the Live Server extension, or run a local server:
   `python3 -m http.server 8000`
3. Open `http://localhost:8000/`.

## Before deployment

- Replace every `https://www.yourdomain.com` URL in HTML, sitemap.xml and robots.txt with the registered domain.
- Keep website photos and logo files together in `assets/images/`. The clinic entrance photo is a genuine clinic photo; other healthcare and editorial photos are illustrative stock imagery.
- Replace stock imagery only with appropriately licensed or clinic-approved photos, and keep image alt text accurate.
- Confirm that all listed services are offered by the clinic.
- Confirm clinic opening hours before adding `openingHoursSpecification` to JSON-LD.
- Replace or remove the sample blog publication date if it does not match the actual publication date.

## Appointment form

The form performs accessible browser validation, but it is intentionally not configured to claim successful submission. Connect it to a real form provider or clinic backend before launch:

- Add an HTTPS form endpoint in the form's `action` attribute.
- In `js/script.js`, submit with `fetch()` and show success only after an HTTP success response.
- Protect the endpoint against spam with a provider CAPTCHA or honeypot.
- Add HTTPS transport, server-side validation, privacy consent and retention rules.
- Never send sensitive medical information in a general email form.

## Domain and hosting

1. Purchase the domain and point its DNS `A`/`AAAA` or CNAME records to the host.
2. Upload the folder contents to the host's public web directory.
3. Configure HTTPS and redirects from `http://` and `www` as appropriate.
4. Use the final canonical domain consistently.
5. Upload `robots.txt` and `sitemap.xml` to the domain root.

## Google Search Console

1. Add a Domain or URL-prefix property for the final domain.
2. Verify ownership using DNS or an HTML verification file/meta tag.
3. Submit `https://www.yourdomain.com/sitemap.xml`.
4. Use URL Inspection for the homepage and key pages.

## Google Analytics

1. Create a GA4 property and data stream.
2. Add the consent-aware GA4 script to the head of each page.
3. Avoid analytics setup until a consent banner and privacy notice are approved for the applicable region.
4. Test events and use DebugView before launch.
