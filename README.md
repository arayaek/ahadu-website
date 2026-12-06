# Ahadu Consulting website

Static version of https://ahaduconsulting.com, rebuilt from the WordPress + Elementor site so it can be hosted for free on GitHub Pages. Plain HTML and CSS with one small JavaScript file. No build step.

```
index.html          the whole one-page site
css/style.css       all styles
js/main.js          mobile menu, contact form sending, scroll-to-top, footer year
images/             every image the site uses (nothing links to the old host)
images/icons/       section icons
```

To preview locally, just open `index.html` in a browser.

---

## 1. Set up the contact form (Formspree)

The old WPForms form does not work on static hosting, so the form now posts to [Formspree](https://formspree.io).

1. Sign up at https://formspree.io using **araya.kebede@ahaduconsulting.com** (submissions are emailed to the account's address, or to whatever address you set on the form).
2. Create a new form. Formspree gives you an endpoint like `https://formspree.io/f/abcdwxyz`.
3. Open `index.html`, find `YOUR_FORM_ID` and replace it with your ID (the `abcdwxyz` part):
   ```html
   <form class="contact-form" action="https://formspree.io/f/abcdwxyz" method="POST">
   ```
4. Commit and push. Send yourself a test message from the live site. The first submission may ask you to confirm the form by email.

Until the ID is filled in, the form shows a message pointing visitors to the email address, and the page always shows a `mailto:` link as a fallback.

---

## 2. Publish on GitHub Pages

> **Preview first:** the `CNAME` file is removed for now so the site can be reviewed at https://arayaek.github.io/ahadu-website/. Leave **Custom domain** empty until launch. At launch, add a file named `CNAME` containing `ahaduconsulting.com` (or type it in Settings → Pages → Custom domain), then do the DNS changes below.

1. Create a new repository on GitHub (for example `ahadu-website`). It can be public, or private if your GitHub plan supports Pages for private repos.
2. Push this folder to it (see the commands at the end of this file).
3. In the repository go to **Settings → Pages**.
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)` → **Save**
4. Still under **Settings → Pages → Custom domain**, make sure it says `ahaduconsulting.com` (the `CNAME` file fills this in automatically) and click **Save** if needed.
5. Change the DNS records at GoDaddy (section 3 below).
6. Once the DNS check passes (minutes to a few hours), tick **Enforce HTTPS** on the same Pages settings screen. If the box is greyed out, GitHub is still issuing the certificate; wait and refresh. It can take up to 24 hours.

---

## 3. DNS changes at GoDaddy

Only **two kinds of records** change: the **A records for `@`** (the bare domain) and the **CNAME for `www`**.

In GoDaddy: **My Products → Domains → ahaduconsulting.com → DNS → DNS Records**.

### A records for the apex domain (`@`)

Delete or edit the existing `A` record(s) with **Name `@`** (they point at the GoDaddy WordPress hosting) so that there are exactly these four:

| Type | Name | Value            | TTL      |
|------|------|------------------|----------|
| A    | @    | 185.199.108.153  | 1 hour   |
| A    | @    | 185.199.109.153  | 1 hour   |
| A    | @    | 185.199.110.153  | 1 hour   |
| A    | @    | 185.199.111.153  | 1 hour   |

If there is an `AAAA` record with Name `@` that points at GoDaddy, it must not keep pointing at the old host. Either delete it, or replace it with GitHub's IPv6 addresses: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

### CNAME for `www`

Edit the existing `CNAME` record with **Name `www`** so it points at your GitHub Pages host:

| Type  | Name | Value                         | TTL    |
|-------|------|-------------------------------|--------|
| CNAME | www  | `<your-github-username>.github.io` | 1 hour |

Use your GitHub username (or organization name) followed by `.github.io`. Do **not** include the repository name. GitHub Pages then redirects `www.ahaduconsulting.com` to `ahaduconsulting.com` automatically.

If GoDaddy has **Domain Forwarding** turned on for the domain, turn it off, because it overrides these records.

### ⚠️ Leave every email record alone

Microsoft 365 email for @ahaduconsulting.com depends on records in the same DNS zone. **Do not edit or delete any of these:**

- **MX** records (e.g. `ahaduconsulting-com.mail.protection.outlook.com`)
- **TXT** records, including the **SPF** record (`v=spf1 include:spf.protection.outlook.com ...`) and the `MS=...` verification record
- **CNAME `autodiscover`** (→ `autodiscover.outlook.com`)
- Any other Microsoft 365 records you see, such as `selector1._domainkey` / `selector2._domainkey` CNAMEs, `_dmarc` TXT, `lyncdiscover` / `sip` CNAMEs, `enterpriseregistration` / `enterpriseenrollment` CNAMEs, or `_sip` / `_sipfederationtls` SRV records

The rule is simple: **touch only the `@` A (and `@` AAAA) records and the `www` CNAME.** Everything else stays exactly as it is.

### Check it worked

DNS changes usually show up within an hour (GoDaddy can take longer). You can check from a terminal:

```
nslookup ahaduconsulting.com          # should list the four 185.199.x.153 addresses
nslookup www.ahaduconsulting.com      # should show <username>.github.io
nslookup -type=mx ahaduconsulting.com # should still show the Outlook/Microsoft MX record
```

Only cancel the GoDaddy WordPress hosting **after** the site loads from GitHub Pages at https://ahaduconsulting.com. Cancel only the *hosting* product, not the *domain registration* or *Microsoft 365*.

---

## 4. Push commands

The repository already has its first commit. After creating an empty repository on GitHub (no README, no .gitignore, no license):

```
cd ahadu-website
git remote add origin https://github.com/<your-github-username>/ahadu-website.git
git branch -M main
git push -u origin main
```

To make changes later: edit the files, then

```
git add .
git commit -m "Describe the change"
git push
```

GitHub Pages republishes automatically within a minute or two.

---

### Notes

- Text is copied verbatim from the live site, including its existing wording (for example "Extenive expertise", "our cervices", "non-for-profit"). Fix these in `index.html` whenever you like.
- Large photos were converted to WebP and resized for faster loading. Logo, favicon and icons are the original SVG/PNG files.
- The Roboto font loads from Google Fonts. The site still works with a system font if that is ever unavailable.
- GitHub docs: [custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
