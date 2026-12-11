# Deploying to www.futurewingsavn.com (GoDaddy cPanel)

Static Next.js site uploaded to GoDaddy shared hosting via cPanel.

---

## Prerequisites

- Node.js 18+ installed on the machine you build from
- cPanel login for the GoDaddy hosting account
- Access to the GoDaddy domain DNS settings

---

## 1. Set up the Google Apps Script lead endpoint

The enquiry form posts to a Google Apps Script web app. Without this, every
form submission is silently discarded.

1. Open https://script.google.com and click **New project**.
2. Delete the default code and paste the contents of `scripts/lead-capture.gs`.
3. On line 20, replace `YOUR_GOOGLE_SHEET_ID_HERE` with the ID of a Google Sheet
   (the long string in the sheet URL between `/d/` and `/edit`).
   The script creates a "Leads" tab in this sheet on the first submission.
4. On line 22, confirm or change the counsellor email address.
5. Click **Deploy → New deployment**.
6. Under **Select type**, choose **Web app**.
7. Set **Execute as** to **Me** (your Google account).
8. Set **Who has access** to **Anyone**.
9. Click **Deploy**. Google will ask you to authorise — review and allow.
10. Copy the **Web app URL**. It looks like:
    `https://script.google.com/macros/s/AKfycb.../exec`

You will paste this URL into `.env.local` in the next step.

---

## 2. Fill in .env.local

Open `website/.env.local` and fill in every value:

```
NEXT_PUBLIC_SITE_URL=https://www.futurewingsavn.com
NEXT_PUBLIC_LEAD_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
NEXT_PUBLIC_META_PIXEL_ID=123456789012345
```

> **Important:** All `NEXT_PUBLIC_` variables are baked into the HTML and JS at
> build time. After changing any value you MUST rebuild (`npm run build`) and
> re-upload the `out/` folder. Simply swapping the `.env.local` file on the
> server does nothing — these are not read at runtime.

---

## 3. Build the site

```bash
cd website
npm install
npm run build
```

This produces the `out/` folder containing every page as static HTML plus all
assets. Confirm it exists:

```bash
ls out/
```

You should see: `index.html`, `about/`, `courses/`, `_next/`, `sitemap.xml`,
`robots.txt`, `.htaccess`, images, and so on.

---

## 4. Back up and clear the old site

**Do this before uploading.** The old site's files are still in `public_html`.

1. Log in to **cPanel** (usually at `yourdomain.com/cpanel` or via GoDaddy
   My Products → Hosting → Manage → cPanel).
2. Open **File Manager**.
3. Navigate to `public_html`.
4. Select all files and folders, click **Compress**, and save the archive as
   `backup-old-site-YYYY-MM-DD.zip` in the home directory (one level above
   `public_html`).
5. Go back into `public_html` and **delete everything** except the backup zip
   (which should be outside it) and `.well-known` if it exists (used by SSL).

---

## 5. Upload the new site

Upload the **contents** of `out/`, not the `out/` folder itself. Every file
that is at `out/index.html` locally must end up at `public_html/index.html`.

### Option A: cPanel File Manager

1. In File Manager, make sure you are inside `public_html`.
2. Click **Upload**.
3. Upload `out/` as a zip:
   ```bash
   cd out && zip -r ../site.zip . && cd ..
   ```
4. Upload `site.zip` into `public_html`.
5. Right-click `site.zip` → **Extract** → extract into `public_html`.
6. Delete `site.zip` from `public_html` after extraction.

### Option B: FTP / SFTP

Use an FTP client (FileZilla, Cyberduck, etc.) with the credentials from
cPanel → FTP Accounts. Upload all contents of `out/` into `/public_html/`.

---

## 6. Verify .htaccess uploaded

`.htaccess` is a hidden file. cPanel File Manager hides it by default.

1. In File Manager, click **Settings** (top right).
2. Check **Show Hidden Files (dotfiles)**.
3. Click **Save**.
4. Verify `.htaccess` is now visible inside `public_html`.

If it is missing, upload `out/.htaccess` manually.

---

## 7. Verify DNS points to GoDaddy hosting

If the domain is on GoDaddy and the hosting is on the same account, DNS is
usually already correct. If not:

1. In GoDaddy → **DNS Management** for `futurewingsavn.com`:
   - `A` record for `@` → your hosting server IP (shown in cPanel → Server
     Information, or in GoDaddy's hosting dashboard).
   - `CNAME` record for `www` → `futurewingsavn.com.` (or the same IP as an A
     record).
2. The `.htaccess` handles the apex → www redirect and the HTTP → HTTPS
   redirect. GoDaddy's free SSL (via cPanel → SSL/TLS Status) must be active.

---

## 8. Verify everything works

Run these from your terminal after DNS has propagated:

```bash
# Homepage loads
curl -sI https://www.futurewingsavn.com/ | head -10
# Should return: HTTP/1.1 200 OK (or HTTP/2 200)

# HTTPS redirect works
curl -sI http://www.futurewingsavn.com/ | grep -i location
# Should show: Location: https://www.futurewingsavn.com/

# Apex redirects to www
curl -sI https://futurewingsavn.com/ | grep -i location
# Should show: Location: https://www.futurewingsavn.com/

# Old slugs redirect (301)
curl -sI https://www.futurewingsavn.com/howtobecomepilot | grep -i location
# Should show: Location: .../how-to-become-a-pilot/

curl -sI https://www.futurewingsavn.com/feestructure | grep -i location
# Should show: Location: .../fee-structure/

# Sitemap and robots.txt
curl -s https://www.futurewingsavn.com/sitemap.xml | head -5
curl -s https://www.futurewingsavn.com/robots.txt

# OG image
curl -sI https://www.futurewingsavn.com/og-image.jpg | head -5

# Security headers
curl -sI https://www.futurewingsavn.com/ | grep -iE '(x-frame|x-content|referrer-policy|permissions-policy)'
```

---

## 9. Post-launch checklist

- [ ] Verify the Google Apps Script endpoint works: submit a test enquiry and
      check the Google Sheet
- [ ] Submit the sitemap in [Google Search Console](https://search.google.com/search-console)
- [ ] Verify the property for `www.futurewingsavn.com` in Search Console
- [ ] Check [PageSpeed Insights](https://pagespeed.web.dev/) for the live domain
- [ ] If `aviation-green.vercel.app` was ever indexed, request removal in Search
      Console or delete the Vercel project
- [ ] Confirm GA4 and Meta Pixel are receiving data (may take 24–48 hours)

---

## Updating the site later

1. Make changes to the source code.
2. Run `npm run build` in the `website/` folder.
3. Upload the new contents of `out/` into `public_html`, overwriting existing
   files. The `_next/static/` folder uses content-hashed filenames, so old and
   new versions do not collide.
4. If you changed `.env.local`, you must rebuild before uploading.
