# Engineering portfolio — v1.0

A static, responsive portfolio based on the approved charcoal/blue dashboard mockup. No frameworks, dependencies, build commands, tracking or backend.

## Preview locally
Extract the ZIP, keep all files together, and open `index.html` in a browser. You can also run `python -m http.server 8000` inside the extracted folder and visit `http://localhost:8000`.

## Customize before publishing
- In `script.js`, update the `profile` object with your public name, GitHub URL, LinkedIn URL, email and résumé path. Place your résumé PDF under `assets/` and set `resume: 'assets/resume.pdf'`.
- The `projects` array contains each project’s title, category, status, thumbnail, summary, tags, objectives, contributions, evidence and next steps. Update the records with actual results, and set `featured: true` for the homepage projects you want to show.
- The three initial WebP thumbnails are crops from the generated design concept, explicitly labeled illustrative. They are NOT photos of your hardware or actual test results. Replace them with your own or authorized images. If you change media to real evidence, update `media()` in `script.js` to use truthful alt text and captions instead of the illustrative label.
- Check all descriptions, team contributions and education before publishing. Do not post proprietary, team-controlled or export-controlled materials without authorization.
- In `styles.css`, the `:root` section controls colors and sizing. `index.html` provides the page shell. Hash navigation enables direct links such as `#project/riscv` without requiring server routing.
- The engineering notebook and project evidence sections are intentionally draft summaries; add actual documentation as it becomes available.

## Deploy to GitHub Pages
1. Back up your existing site first. Keep this version in a separate branch or repository while reviewing it.
2. For a user site, use a repository named `<username>.github.io`; for a project site, use any repository name.
3. Upload the contents of this folder (not the containing folder) to the publishing branch root. Preserve `assets/` and relative paths.
4. In the repository settings, go to Pages, select Deploy from a branch, and choose the publishing branch and `/ (root)`. Save. If your existing site uses a different deployment workflow, review it before changing settings.
5. Open the deployed site, test navigation on desktop and mobile, and check your actual résumé and contact links.

No repository has been created or changed by this delivery.
