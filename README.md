# Valdez Dental — Redesign (Tailwind v4)

Static multi-page site. Layout inspired by the "Gardener" Framer template (hero + quick booking card, feature block
with quote, availability band, image service cards, testimonials, FAQ, CTA). Content + media from valdezdental.org.

## Structure
```
index.html      Home
about.html      Dr. Ben Melton, DDS — story, education, life in Valdez
services.html   General, Preventative, Restorative, Cosmetic (detail sections) + FAQ
contact.html    Appointment form (date + day sync), hours, contact, map
src/
  input.css     Tailwind v4 foundation (@theme colors/fonts, components, animations)
  output.css    Compiled CSS (linked in every page)
  main.js       Animations + appointment logic (+ hero quick-booking → contact form prefill)
  img/logo.svg  Fallback transparent logo (used only if the original PNG fails to load)
```

## Logo
The site uses Valdez Dental's ORIGINAL transparent logo (color-valdez-dental-logo-transparent.png).
On dark backgrounds it's turned white with the `.logo-white` CSS filter. For production, download it into src/img/.

## Run
```
npm install
npm run dev     # watch → rebuilds src/output.css
npm run build   # minified
```

## Appointment form
- Date → day fills automatically; day chip/dropdown → next matching date fills.
- Friday–Sunday blocked (hours: Mon–Thu 9 AM – 5 PM). Slots 9:00 AM – 4:30 PM.
- The hero "Book your appointment" card passes service + date to the contact form.
- Connect email/backend in `initAppointment()` in `src/main.js`.

## Notes
- Testimonials are short paraphrases of the reviews on the old site.
- Photos load from the Squarespace CDN; download into src/img/ for production.
