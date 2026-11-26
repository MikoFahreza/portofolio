# Portfolio Media Placeholders

Replace these placeholder SVG files with your real screenshots and documentation photos.

## Folder Structure

- `public/images/projects/` — Project UI screenshots / architecture previews (recommended aspect ratio **16:9**, e.g. `1280x720`).
- `public/images/experiences/` — Work & internship documentation photos (recommended aspect ratio **4:3**, e.g. `1200x900`).

## How to Replace

1. Put your image file (`.png`, `.jpg`, or `.webp`) into the corresponding folder above.
2. Open `src/data/content.js`.
3. Update the `image` (in `projects.items`) or `gallery` (in `experience.items`) path to point to your file (for example `/images/projects/payslip-mailer.png`), and set `isPlaceholder: false`.
