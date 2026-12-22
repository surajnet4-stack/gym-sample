# Iron Yard Fitness — sample gym website

A one-page demo website for a made-up gym in Deoria, Uttar Pradesh. It is a sales sample for simple gym sites: plain HTML, CSS and a little JavaScript. No build step, no framework, no tracking, no cookies and no paid services.

- **Live site:** https://surajnet4-stack.github.io/gym-sample/
- **Repository:** https://github.com/surajnet4-stack/gym-sample

> Everything on the demo is made up: gym name, address, phone number, timings, prices and photo slots.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All page content. The three edit spots are marked with `EDIT` comments. |
| `styles.css` | All styles. Mobile first, no framework. |
| `script.js` | Small helper that marks today's row in the timings table. |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Simple "IY" letter-mark icons. |

## The 3 places to edit

All three are in `index.html`. Each spot has a clear `EDIT` comment in the code.

### 1. Gym name

Search for `Iron Yard` and replace it with the gym's real name. Check these places:

- `<title>` and `<meta name="description">`
- Open Graph tags (`og:title`, `og:description`)
- Header brand text and the `aria-label` on the brand link
- The two lines of the main heading (currently "Iron Yard" and "Fitness")
- The small line in the rate-list header ("Iron Yard Fitness · No joining fee")
- The address block and the Google Maps link
- The sketch map label (`IRON YARD`) and its title/description
- `alt` text when you add real photos
- The brand mark `IY` and favicon files, if the new initials are different

If the new name is longer or shorter, adjust the wording so the heading still looks right.

### 2. Phone number

There are two numbers to replace:

- **Call button:** visible text `+91 98765 43210` and the link `tel:+919876543210`.
- **WhatsApp button:** placeholder `91XXXXXXXXXX` inside `https://wa.me/91XXXXXXXXXX?text=...`. Replace it with the full WhatsApp number in country format, digits only, no `+` and no spaces (for example `919876543210`). The `?text=` part is the prefilled message.

For a real gym, use the same number in both places. The demo keeps them different because the WhatsApp number is a placeholder.

### 3. Photos

The six frames in the Photos section are CSS placeholders. They are labelled "Photo slot 01" to "Photo slot 06" and show the file path each one expects.

1. Make a folder named `photos` in the repository root.
2. Add the gym's own photos, for example `photos/01-main-floor.jpg`.
3. In `index.html`, find each `<div class="photo-stage">…</div>` and replace everything inside it with one image tag:

```html
<div class="photo-stage">
  <img src="photos/01-main-floor.jpg" alt="Main floor at Iron Yard Fitness">
</div>
```

Keep the frame, tape and `<figcaption>`. The CSS already makes the image fill the frame with `object-fit: cover`. Use JPG or WebP, about 1200–1600 px wide, and compress each photo to under 250 KB so the page stays fast on phones.

## Publishing

GitHub Pages serves the `main` branch from the repository root (`/`). Commit or upload a change to `main`, wait about a minute, and reload the live link. There is no build step.

## Credits

The display font is **Anton** by The Anton Project Authors, used under the SIL Open Font License 1.1. It is loaded from Google Fonts in `index.html`.
