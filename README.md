# Games For JWs

Production site: https://gamesforjws.com

## Deployment

Every push to `main` automatically uploads the website through GitHub Actions using FTPS. You can also run **Actions → Deploy Games For JWs (live) → Run workflow**.

Required repository secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.

**Important:** Before deploying website content, confirm the FTP user's root folder. The workflow currently targets `/public_html/`; this must match the hosting account's folder for gamesforjws.com. GitHub action and repository metadata are excluded from upload, while website files are included. The sync is non-destructive to avoid wiping existing server files.

The original Games For JWs demo source must be imported into this repository before the website can go live. Do not publish a placeholder page over the production site.
