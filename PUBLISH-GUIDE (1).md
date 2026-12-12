# ሂሳቤ ላይ ማድረግ · Putting ሂሳቤ online (free, ~10 minutes)

You need an **https** address. Without one the phone will not offer **አስገባ · Install**.
This guide gives you one on Cloudflare's free plan — no card, no server, no code.

The folder to publish is already prepared: **`/home/user/www/`**
(that is `index.html` + `manifest.webmanifest` + `sw.js` + `icons/`). Nothing else goes up.

---

## Step 1 · Make a Cloudflare account (2 min)

1. Go to **dash.cloudflare.com** → **Sign up**.
2. Email + password. Verify the email.
3. No domain, no payment card needed.

---

## Step 2 · Create the project (1 min)

1. Left menu → **Workers & Pages** (or "Compute (Workers)" in newer dashboards, then **Pages**).
2. **Create application** → **Pages** → **Upload assets**
   (on some screens it says **Get started → Drag and drop your files**).
3. **Project name:** `hisabe`
   → your address becomes **`hisabe.pages.dev`**.
   If it says the name is taken, use `hisabe-et` or `hisabe-app`; whatever you type is the address.
4. **Create project.**

> Pick **Upload assets / Drag and drop**, *not* "Connect to Git". Drag-and-drop projects can never be switched to Git later — that's fine here, and it keeps this simple.

---

## Step 3 · Upload the folder (2 min)

1. Drag the **whole `www` folder** into the upload box — or drag a **zip of it**.
   - The files must land *directly* in the box: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`.
   - **Do not** drag the parent folder so that the path becomes `www/index.html` — then the address shows 404.
2. Watch for a **red warning** next to any file (means too big — ours are not, the biggest is 246 KB).
3. **Deploy site** (`Save and Deploy` on some screens).
4. Wait for **Success**, then **Visit**.

**If 404 on the address:** the `index.html` went in one folder too deep. Create a new deployment (Step 5) and drag the *contents* of `www`, not the folder itself.

---

## Step 4 · Check it before a single customer sees it

Open **`https://hisabe.pages.dev`** on a phone (the phone, not the computer) and check five things:

| # | Check | Expected |
|---|---|---|
| 1 | Page looks like the app — teal header, `ሂሳቤ` | yes |
| 2 | Padlock / `https` in the address bar | yes |
| 3 | **አስገባ · Install** card appears after ~1 second | yes |
| 4 | Tap it → `ሂሳቤ` icon on the home screen | yes |
| 5 | Open the icon → app fills the screen, **no browser bar** | yes |
| 6 | Phone in **airplane mode**, open the icon again | app still opens |

If #3 does not appear: the manifest or icons did not upload (Step 3) — check `hisabe.pages.dev/manifest.webmanifest` opens as text, and `hisabe.pages.dev/icons/icon-192.png` shows the icon.

---

## Step 5 · Later updates (when I send you a new version)

The dashboard cannot replace a single file, so:

1. **Workers & Pages** → **hisabe** → **Create a new deployment**
2. Choose **Production**
3. Drag the **whole folder again** → **Deploy**

Old phones pick up the new version the next time they open the app online (the service worker refreshes itself). Their saved receipts are safe — the data lives on their phone, not on the site.

**Remember the version number:** the address stays the same, the `BUILD` date inside changes. If a business says "it didn't change", **close the app completely and open it again once with internet**, then it updates.

---

## Two things to tell every business (this is the part that loses data if skipped)

1. **Install first, then record.** The installed app keeps its own storage, separate from the browser copy. Receipts recorded in the browser tab do **not** show up in the installed app.
2. **Don't clear the browser/app storage** of this app — that deletes the records. (The PDF download exists exactly for this.)

---

## Costs and limits (free tier, today)

- Unlimited requests and bandwidth for a static site; **25 MiB per file**, 1,000 files on drag-and-drop. This app: **5 files, 246 KB.**
- Card is only needed for a **custom domain** (e.g. `hisabe.et`). `hisabe.pages.dev` is free and https.
- The address is public. Anyone with the link can open the app — that's fine: it holds no data until a business registers it, and nothing is stored on the server.

---

## Alternative: GitHub Pages (if you prefer)

Same result, one difference: it must be a **public** repository.
1. github.com → **New repository** → name `hisabe` → Public → Create.
2. **Add file → Upload files** → drag the contents of `www` → **Commit**.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → **Save**.
4. After ~1 minute: **`https://<your-username>.github.io/hisabe/`** — use that whole path, the trailing folder matters.

---

*ሂሳቤ · Hisabe — 0956 20 21 20 — version 1.0, build 2026-12-11*
