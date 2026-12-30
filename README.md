# QUICO Media
## Deploy
1. GitHub Desktop: File > Add local repository > this folder > create a repository > Commit to main > Publish repository.
2. Vercel: Add New > Project > import the repo > preset Other, no build command > Deploy.
3. Vercel Settings > Domains: add media.quico.website. At your DNS provider add CNAME, name `media`, value `cname.vercel-dns.com` (use Vercel's value if it shows a different one).
## AdSense
Set client and slot IDs in assets/js/config.js and edit ads.txt. AdSense reviews the root domain, so quico.website/ads.txt should also carry the line. Enable a Google-certified consent message (AdSense > Privacy & messaging) before serving ads. Keep auto ads off near tool buttons.
No Content-Security-Policy is set, because a strict one blocks AdSense.
## ZIP
Run `sh build_zip.sh` or `./build_zip.ps1` inside this folder.
