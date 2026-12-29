# Games For JWs
Production: https://gamesforjws.com

This is the existing Gather · Game Night ChatGPT Sites demo, ported to Apache/PHP 8.1+ for SiteGround. The browser files and original prompt bank have been preserved. The original Cloudflare D1 APIs are replaced by PHP endpoints with locked, atomic JSON state outside public_html. Rooms expire after 24 hours; active demo sessions are not transferred to production.

Every push to main runs PHP/JS checks, tests game endpoints, uploads only public/ over explicit FTPS using the existing FTP_SERVER, FTP_USERNAME and FTP_PASSWORD GitHub secrets, then tests the live site. The upload script looks for the existing domain/public_html or public_html root and never deletes files. PHP must be able to write a private directory alongside public_html. Do not move runtime data into the document root.

For local checks: php -S 127.0.0.1:8080 -t public tests/router.php
Then: node tests/smoke.mjs

No database configuration or Node server is needed on the shared host. PHP 8.1 or higher is required.
