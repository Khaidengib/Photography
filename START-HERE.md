# Khaiden Gibson Photography: your website

## What is in this folder
- index.html, base.css, core.js: the website itself. You never need to edit these.
- content.js: THE ONLY FILE YOU EDIT. All words, collections and photo lists live here.
- The photos (closet.jpg, clouds.jpg ...) sit in the main folder next to these files. Each photo has a full size file (sunrise.jpg) and an optional small copy (sunrise-t.jpg) that makes the site load faster.
- favicon.svg, apple-touch-icon.png, og.jpg: the little tab icon, the iPhone home-screen icon and the picture people see when you share your link.
- vercel.json, robots.txt: settings for hosting. Leave them alone.

## Edit the site after it is live (easiest way, works from a phone or laptop)
1. Go to github.com, open your repository, click content.js.
2. Click the pencil icon (Edit this file).
3. Change the words you want. Keep all quote marks ' ', commas and brackets in place.
4. Click Commit changes, then Commit changes again. In about 30 seconds the live site updates.

## Add a photo
1. In your repository's main page, click Add file, then Upload files.
2. Drag in your photo. Name it with lowercase letters and no spaces, for example sunrise.jpg.
   Best size: about 2500 pixels on the long side, JPG, under 5 MB.
3. Commit changes.
4. Open content.js and add 'sunrise' (no .jpg) to the photos list of a collection.
   Example: photos: ['eyes', 'clouds', 'sunrise'],
5. Optional: add a short description in the alts section at the bottom for screen readers.

## Change a collection cover
Change the word after cover: in that collection.

## Make a new collection
Copy one whole { ... } block in categories, paste it after the last one, put a comma between blocks, and change slug (lowercase letters only), name, line, photos and cover.

## If something looks broken
Almost always a missing quote mark or comma in content.js. Click History on that file in GitHub and Revert, or ask Claude to check it.
