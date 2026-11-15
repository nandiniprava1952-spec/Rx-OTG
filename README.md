# NCD Patient Record — PWA (Odisha NHM)
Offline-first data-entry app generated from the XLSForm (`form.json`): cascading District/Facility/Block, relevance, constraints, treatment due dates, referral WhatsApp/SMS alerts, photo repeats, English/Odia toggle. Records are saved on the device (IndexedDB); export as CSV/JSON from the home screen.

## Deploy on GitHub Pages
1. Create a repo, upload all files in this folder (keep `.github/` and `.nojekyll`) to `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**. The workflow publishes on every push.
3. Open `https://<user>.github.io/<repo>/` on the phone → Install / Add to Home Screen.

## Update
- Form changes: regenerate `form.json` from the xlsx, then bump `V` in `sw.js`.
- Cover/icons: replace `cover-*.webp`, `icons/*`.
