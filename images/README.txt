================================================================================
FLORAL VIBE — LOCAL IMAGES REPLACEMENT GUIDE
================================================================================

This folder is reserved for your custom local event decoration photos.
Currently, `index.html` and `script.js` use high-resolution placeholder URLs
from Unsplash so the website looks complete out of the box.

HOW TO REPLACE PLACEHOLDER IMAGES WITH YOUR OWN PHOTOS:
--------------------------------------------------------------------------------
1. Place your high-resolution JPG, PNG, or WebP photos inside this `images/`
   directory. Recommended dimensions:
   - Hero Background: 1920x1080px (landscape)
   - Event Type Cards: 800x600px (4:3 landscape)
   - Package Cards: 800x600px (4:3 landscape)
   - Gallery Items: 1000x800px or 800x1000px (consistent high quality)

2. Use clean, lowercase filenames without spaces, for example:
   - images/hero-bg.jpg
   - images/event-birthday.jpg
   - images/event-wedding.jpg
   - images/event-shower.jpg
   - images/event-anniversary.jpg
   - images/event-puberty.jpg
   - images/event-corporate.jpg
   - images/package-01-balloons.jpg
   - images/package-02-combo.jpg
   - images/package-03-artificial.jpg
   - images/package-04-fresh.jpg
   - images/gallery-01.jpg ... images/gallery-08.jpg

3. Update the image paths:
   - Open `index.html` and replace the `src="https://images.unsplash.com/..."`
     attributes in the Hero, Event Types, Packages, and Gallery sections with
     your local paths (e.g., `src="images/hero-bg.jpg"`).
   - Keep descriptive `alt` attributes for accessibility and SEO.

4. Tip for Performance:
   - Compress images (e.g., via TinyPNG or Squoosh) to keep file sizes under
     300KB each for fast mobile loading.
================================================================================
