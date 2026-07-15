# Razex Technologies Website

A plain HTML/CSS/JS website — no build tools, no framework. Open the folder in VS Code and edit directly.

## Folder structure

```
razex-website/
├── index.html          ← all page content & structure
├── css/
│   └── style.css       ← all styling
├── js/
│   └── main.js         ← animations, form handling, mobile menu
├── images/
│   ├── logo/            (already has your RX logo)
│   ├── hero/             hero.jpg   ← homepage banner photo
│   ├── laptops/          business.jpg, creator.jpg, gaming.jpg, student.jpg
│   ├── desktops/         vanta-rx1.jpg, studio-editor.jpg, office-tower.jpg, cortex-ai.jpg
│   └── gallery/          gallery-1.jpg … gallery-6.jpg
└── README.md            ← this file
```

## Adding photos

Every photo slot on the site is already wired up and waiting for a file. To add a photo:

1. Name your photo file **exactly** as listed above (e.g. `gaming.jpg`).
2. Drop it into the matching folder inside `images/`.
3. Refresh the page — it appears automatically. No code changes needed.

If a file is missing, that slot just shows a light grey box with a label telling you which filename it's waiting for — so you always know what's left to add.

Recommended sizes: hero.jpg ~1400×900px, product photos ~800×600px, gallery photos any ratio (roughly square-ish works best). JPG or PNG both work — just keep the filename extension the same as listed, or update the `src=` in `index.html` if you use a different one (e.g. `.png`).

## Editing text, prices, and links

Everything is in `index.html`. Open it in VS Code and search (Ctrl/Cmd+F) for the section you want:

- `id="laptops"` — the laptop shop section
- `id="desktops"` — the desktop PC shop section
- `id="enquire"` — custom build / business / service enquiry forms
- `id="gallery"` — customer showcase photos
- `id="contact"` — contact details and form

Prices, names, and descriptions are plain text inside `<h3>`, `<p>`, and `.price` tags — just edit and save.

## Editing links

- Nav links and footer links are `<a href="#section-id">Text</a>` — change the visible `Text`, or change `#section-id` to point elsewhere (another section on the page, or a full URL like `https://instagram.com/razextechnologies`).
- Social links in the footer currently point to `#` — replace with your real profile URLs.
- WhatsApp float button (bottom-right) also points to `#` — replace with `https://wa.me/91XXXXXXXXXX` once you have your number.

## Contact form emails

The four forms (Custom Build, Business & Corporate, Service & Repair, Contact) currently send to:

```
hello@razex.tech
```

To change this, open `js/main.js` and edit the line near the top:

```js
const RECEIVING_EMAIL='hello@razex.tech';
```

## WhatsApp button

The floating WhatsApp button (bottom-right) opens a chat with a pre-filled message. Set your real number in `js/main.js`:

```js
const WHATSAPP_NUMBER='910000000000';
```

Use the international format with no `+`, spaces, or dashes (e.g. a +91 98765 43210 number becomes `919876543210`).

## "Enquire to buy" buttons

Each laptop/PC tile has its own "Enquire to buy" button. Clicking it jumps to the Custom Build form and automatically fills in a **Product** field with that item's name, so you know exactly which product the enquiry is about when the email arrives.

## Previewing locally in VS Code

1. Install the **Live Server** extension (by Ritwick Dey) from the VS Code Extensions panel.
2. Right-click `index.html` → **Open with Live Server**.
3. It opens in your browser and auto-refreshes whenever you save a file.

## Deploying

This is a static site — no server or database needed. You can deploy it by:

- Dragging the whole folder into [Netlify Drop](https://app.netlify.com/drop)
- Uploading it to any standard web hosting (cPanel, GitHub Pages, Vercel, etc.)
- Or handing the folder to a developer to wire into a domain

No build step is required — the folder as-is is the finished site.
