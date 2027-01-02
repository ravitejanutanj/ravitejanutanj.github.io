# Ravi Teja Jyothula — Portfolio Website (GitHub Pages Ready)

Clean, fast-loading, multi-page static HTML/CSS portfolio following a black background (`#000000` / `#0f0f0f`), white text (`#FFFFFF` / `#CCCCCC`), and red active/hover accents (`#E50914`).

## Included Files
- `index.html` — Home page with full career history, contact info, verified KPIs (including 17 peer-recognized performance accolades (HOMER Awards) since March 2022), core skills, and links to all 4 sub-pages
- `images.html` — Visual creative gallery (10 compressed web-ready images from Google Drive `Portfolio` & `SP studios`, lazy-loaded)
- `case-study.html` — Full write-ups for all 17 verified case studies, decks, audits, and turnarounds with external Drive links
- `marketing-projects.html` — Verified marketing, consulting, BIA, AIESEC, localization, and Community Investment campaigns
- `certifications.html` — Education, all 78 completed university courses (TRU: 20 courses; Osmania B.Pharm: 58 courses/labs/seminar), certifications, and Honors & Awards
- `styles.css` — Shared stylesheet with persistent top navigation, active red highlight states, lightbox modal, and filter bar
- `script.js` — Lightweight zero-dependency vanilla JavaScript powering the image lightbox modal (zoom/prev/next/Escape) and search/filter controls on Case Studies (17) and University Courses (78)
- `assets/` — Optimized web-ready JPEG images downloaded from Google Drive

## Deploy to GitHub Pages
1. Create a new repository on GitHub (for example, `ravitejaj.github.io` or `portfolio`).
2. Upload all files and the `assets/` folder from this directory to the root of the repository.
3. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` / `/ (root)`, and click **Save**.
4. Your site will be live shortly at `https://<username>.github.io/` (or `/<repo-name>/`).

## Latest External Links
- **Marketing Portfolio PDF (`Ravi_teja_Jyothula_Marketing_Portfolio.pdf`):** https://drive.google.com/file/d/1S3u7GRrGVyETIS3w4FGMvwsTqzkayPWh/view?usp=drivesdk
- **Master Resume PDF (`Ravi_teja_Jyothula_Master_Resume_Dec_2026.pdf`):** https://drive.google.com/file/d/1nhtXNAZcNA7RrACbUcktuQ_YQaFHkoCm/view?usp=drivesdk
- **Customer Flow Animated Google Slides Deck:** https://docs.google.com/presentation/d/1s6ZfZPa_kB_uvjvjTWV2nR54uQKHKhzKX9OAtaGs1bU/edit?usp=drivesdk&ouid=108994487290617145405

## Contact Me Chat Bubble (Configured & Live)
The bottom-right red **Contact me** chat bubble submits via native Vanilla JS `fetch()` (`POST`, `Accept: application/json`) to your live Formspree endpoint:
```js
const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/xvkrngpz";
```
No external CDN scripts or bundlers are needed. If a visitor experiences a network issue, the popup cleanly falls back to `mailto:raviteja.jyothula@outlook.com`.
