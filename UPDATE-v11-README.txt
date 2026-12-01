UPDATE v11 - sirf ye files copy karein (poora project replace NAHI karna)

NAYI files (seedha copy kar dein, kisi se takrati nahi):
  public/favicon.ico, favicon-48x48.png, favicon-96x96.png, icon-192.png, icon-512.png, apple-touch-icon.png
  public/manifest.webmanifest
  public/og/area-architects-in-lahore.jpg, area-architects-in-gujrat.jpg
  src/data/areas.ts, src/pages/Area.tsx, src/lib/format.ts, src/styles/updates.css
  scripts/set-host.mjs

BADLI hui files (agar aap ne inhe khud edit kiya hai to overwrite se pehle compare karein):
  index.html            (icons links, Facebook, title/description, JSON-LD)
  package.json          (sirf "set-host" script add hui)
  public/llms.txt
  scripts/check-seo.mjs
  src/App.tsx           (2 route lines + Area import)
  src/components/Footer.tsx  (Facebook link + updates.css import)
  src/data/seo.ts, src/data/site.ts
  src/pages/Blog.tsx, BlogPost.tsx, Contact.tsx, Home.tsx

hami.css ko haath NAHI lagaya, isliye aap ka background/theme change safe hai.
Phir: npm run build  ->  deploy.
