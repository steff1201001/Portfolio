# Riyanka Steffy Sylvester — Portfolio

Single-page portfolio for Forward Deployed Engineer / Applied AI roles.
React + Vite, Tailwind CSS, Framer Motion. Dark theme by default with a light toggle. Deploys to GitHub Pages.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Deploy to GitHub Pages

1. Create a GitHub repo and push this folder to the `main` branch.
   - Name it `<your-username>.github.io` to get the site at `https://<your-username>.github.io/`
   - Any other name works too: the site will be at `https://<your-username>.github.io/<repo-name>/`
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site (about 1–2 minutes). The live URL appears under **Actions** and **Settings → Pages**.

No config change is needed for the repo name: `vite.config.js` uses relative paths (`base: "./"`).

## Customize

| What | Where |
|---|---|
| All text: headline, summary, projects, experience, education, certifications, links | `src/data/content.js` |
| Colors (teal / blush / navy palette) | `tailwind.config.js` → `theme.extend.colors` |
| Fonts | `index.html` (Google Fonts link) + `tailwind.config.js` → `fontFamily` |
| Section layout and order | `src/App.jsx` |
| Avatar illustration + floating cards | `src/components/Avatar.jsx` |
| Scroll reveal, 3D tilt cards | `src/components/ui.jsx` |

**Before publishing, replace the placeholders in `src/data/content.js`:**
- `links.linkedin`, `links.github`
- each project's `repo` URL, and `demo` once a project is live
- each project's `status`: change `"In progress"` to `"Live"` when it ships
- drop your resume into `public/resume.pdf` (the "Download resume" button points there)

## Avatar

The hero uses a built-in, original animated SVG illustration (floating, blinking, typing). It is drawn in `IllustratedAvatar` in `src/components/Avatar.jsx`; colors are in the `C` object at the top of that function.

**To use your own image or GIF instead:**
1. Save it as `public/avatar.png` (or `.gif` / `.webp`), square, at least 800×800, ideally with a transparent or soft background. Keep GIFs under 2 MB.
2. In `src/data/content.js`, set `avatarSrc: "./avatar.png"`.

The floating RAG / LangGraph / code cards stay around it automatically.

### Image-generator prompt for the avatar

Use it with a reference photo of yourself so the likeness carries over:

> Friendly, professional digital illustration of a young South Asian woman software engineer, waist-up, facing the viewer with a warm, genuine smile. Long dark wavy hair falling past the shoulders, soft facial features, warm brown skin, small gold stud earrings. Wearing a light pastel lilac top with a delicate floral print (soft pink and pale yellow flowers). She is working on a laptop, hands on the keyboard, with a soft teal glow from the screen. Clean flat-vector style with subtle soft shading, modern tech-illustration aesthetic. Not childish or chibi, no exaggerated proportions. Plain transparent or very soft teal-to-pink gradient circular background. Square 1:1 composition, centered, high resolution, no text.

To animate it, use an image-to-video or loop tool with: *subtle 3-second seamless loop: gentle blink, slight head tilt, hands typing, soft screen glow pulsing; no camera movement.* Export as GIF or WebP under 2 MB.

## Accessibility & performance

- Respects `prefers-reduced-motion` (animations turn off).
- Theme choice is saved in the browser; first paint uses the saved theme.
- No backend, no trackers. Static files only.
