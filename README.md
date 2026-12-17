# Sri Kala Bhairava Devasthanam (శ్రీ కాలభైరవ దేవస్థానం)
### Featuring Sri Kalika Matha Temple (శ్రీ కాళికా మాత ఆలయం)

A static, lightweight, bilingual (English & Telugu) temple website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready for direct deployment to **Netlify** with no backend or build tools required.

---

## Project Structure

```text
kala-bhairava-temple/
├── index.html          # Responsive entry: Desktop full layout (>=900px) + Mobile App Hub (<=899px)
├── style.css           # Lavender, Deep Purple, Antique Gold & Ivory design system
├── script.js           # Bilingual EN/TE dictionary, gallery lightbox, placeholders, config
├── CNAME               # Custom domain configuration (bhairava.sannivesham.com)
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap covering homepage and all subpages
├── README.md           # Maintenance, checklists, and Netlify deployment guide
├── pages/              # Dedicated individual pages for mobile navigation & direct linking
│   ├── about.html
│   ├── kala-bhairava.html
│   ├── kalika-matha.html
│   ├── darshan.html
│   ├── poojas-sevas.html
│   ├── festivals.html
│   ├── gallery.html
│   ├── live-darshan.html
│   ├── donations.html
│   └── contact.html
└── assets/
    ├── images/         # Place authentic temple photographs here (see checklist below)
    ├── icons/
    │   └── favicon.svg # Temple emblem favicon
    └── fonts/          # Optional folder for self-hosted .woff2 fonts if offline hosting is needed
```

---

## 1. Image Replacement Checklist

All images are referenced directly from `assets/images/`. Until you add real photographs, the site renders graceful temple-framed placeholders with zero broken-image icons. **Simply copy your JPEG/WebP/PNG files into `assets/images/` using these exact filenames** — no HTML or CSS edits required.

| # | Exact Filename (`assets/images/...`) | Section(s) Using It | Recommended Aspect Ratio | Recommended Resolution |
|---|---|---|---|---|
| 1 | `kala-bhairava-hero.jpg` | Hero Section (Main Portrait Frame) | `4:5` | `1200 × 1500 px` |
| 2 | `temple-architecture.jpg` | Hero Section (Inset) & Photo Gallery (`Temple`) | `4:3` | `1200 × 900 px` |
| 3 | `temple-about.jpg` | About Section — Sri Kala Bhairava Devasthanam | `16:10` | `1280 × 800 px` |
| 4 | `temple-entrance.jpg` | About Section — Sri Kalika Matha Temple | `16:10` | `1280 × 800 px` |
| 5 | `kala-bhairava-deity.jpg` | Temples/Deities Section (Sri Kala Bhairava) & Gallery (`Deities`) | `4:5` | `1200 × 1500 px` |
| 6 | `kalika-matha-deity.jpg` | Temples/Deities Section (Sri Kalika Matha) & Gallery (`Deities`) | `4:5` | `1200 × 1500 px` |
| 7 | `temple-festival.jpg` | Festivals Section (Important Festivals Card) | `16:10` | `1280 × 800 px` |
| 8 | `temple-pooja.jpg` | Festivals Section (Special Pooja Card) | `16:10` | `1280 × 800 px` |
| 9 | `temple-interior.jpg` | Photo Gallery (`Temple`) | `4:3` | `1200 × 900 px` |
| 10 | `temple-gallery-01.jpg` | Photo Gallery (`Temple`) | `4:3` | `1200 × 900 px` |
| 11 | `temple-gallery-02.jpg` | Photo Gallery (`Poojas`) | `4:3` | `1200 × 900 px` |
| 12 | `temple-gallery-03.jpg` | Photo Gallery (`Festivals`) | `4:3` | `1200 × 900 px` |
| 13 | `temple-gallery-04.jpg` | Photo Gallery (`Events`) | `4:3` | `1280 × 960 px` |

> **Tip:** Compress photographs (under ~250–350 KB each) for fast loading on mobile networks.

---

## 2. Content Replacement Checklist

Because authentic temple facts were intentionally never fabricated, update the verified content in **`script.js`** (inside `TRANSLATIONS.en` and `TRANSLATIONS.te`, so both English and Telugu stay synchronized) and in **`index.html`** (for fallback/default English text & JSON-LD metadata):

- [ ] **Hero Tagline (`hero.tagline`)**: Replace temporary neutral tagline with verified temple blessing or slogan.
- [ ] **About — Sri Kala Bhairava Devasthanam (`about.bhairava.*`)**: Add Temple Introduction, History, Religious Significance, Temple Traditions, and Importance for Devotees.
- [ ] **About — Sri Kalika Matha Temple (`about.kalika.*`)**: Add Temple Introduction, History, Religious Significance, Temple Traditions, and Importance for Devotees.
- [ ] **Deity Profiles (`deities.bhairava.*`, `deities.kalika.*`)**: Add temple-specific Religious Significance and Relevant Temple Information.
- [ ] **Darshan Timings (`timings.*`)**: Replace `"Darshan timings will be updated."` with verified Morning, Evening, Special Darshan, and Special Occasion timings.
- [ ] **Poojas & Sevas (`poojas.*`)**: Add verified Daily Poojas, Special Poojas, Abhishekam, Archana, and Other Seva lists/schedules. Optionally replace `href="#contact"` on `#poojas-sevas` with an official external booking link if available.
- [ ] **Festivals & Special Occasions (`festivals.*`)**: Add verified festival names, descriptions, and dates.
- [ ] **Live Darshan (`TEMPLE_CONFIG` in `script.js`)**: Set `liveDarshanEmbedUrl` (e.g., `https://www.youtube.com/embed/...`) and `liveDarshanExternalUrl`.
- [ ] **Donations & Seva Information (`donations.*`)**: Add verified Account Name, Bank & Branch, Account Number, IFSC Code, official UPI ID/QR, and Seva guidelines.
- [ ] **Location & Contact (`contact.*` + `TEMPLE_CONFIG` in `script.js`)**:
  - Update Temple Address, Contact Number, Email Address, and Office Hours in `index.html` and `script.js`.
  - Set `googleMapsEmbedUrl` and `directionsUrl` in `TEMPLE_CONFIG` (`script.js`).
  - Update Footer address/phone placeholders and add verified social media links if applicable.
- [ ] **SEO Metadata (`index.html`, `sitemap.xml`, `robots.txt`)**: Update the JSON-LD `@type: "HinduTemple"` address/telephone and replace `https://your-temple-domain.netlify.app` with your live domain.

---

## 3. Netlify Deployment Instructions

### Option A: Drag-and-Drop (Fastest, Zero Setup)
1. Log in to [Netlify](https://app.netlify.com/).
2. Go to **Sites** &rarr; **Add new site** &rarr; **Deploy manually**.
3. Drag and drop the entire `kala-bhairava-temple/` folder onto the upload zone.
4. Netlify publishes the site immediately (no build command or publish directory adjustment needed).

### Option B: Git-Connected Continuous Deployment
1. Push the `kala-bhairava-temple/` directory to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, choose **Add new site** &rarr; **Import an existing project**.
3. Select the repository and leave **Build command** blank and **Publish directory** as `.` (or the folder containing `index.html`).
4. Click **Deploy site**. Any future photo or text commits will redeploy automatically.
