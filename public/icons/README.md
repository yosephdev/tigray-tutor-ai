# PWA Icons Required

You need to create PWA icons in various sizes for the Progressive Web App to work properly.

## Required Icon Sizes:

- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

## Quick Generation Methods:

### Option 1: Use an Online Tool

1. Visit https://www.pwabuilder.com/imageGenerator
2. Upload a square logo (at least 512x512px)
3. Download all generated sizes
4. Place them in this /public/icons/ directory

### Option 2: Use a Design Tool

1. Create a 512x512px square logo in Figma/Photoshop/GIMP
2. Export in the sizes listed above
3. Save all icons in this directory

### Option 3: Use ImageMagick (Command Line)

```bash
# Install ImageMagick first
# Then run from your logo file:
convert logo.png -resize 72x72 icon-72x72.png
convert logo.png -resize 96x96 icon-96x96.png
convert logo.png -resize 128x128 icon-128x128.png
convert logo.png -resize 144x144 icon-144x144.png
convert logo.png -resize 152x152.png icon-152x152.png
convert logo.png -resize 192x192 icon-192x192.png
convert logo.png -resize 384x384 icon-384x384.png
convert logo.png -resize 512x512 icon-512x512.png
```

## Temporary Solution:

For development, you can use a simple SVG or create basic placeholder icons.
The app will work but won't have proper icons until you add them.

## Recommended Design:

- Use your Tigray Tutor logo
- Ensure good contrast (works on light and dark backgrounds)
- Include a simple, recognizable symbol (like the BookOpen icon)
- Use your brand colors (#6366f1 indigo)
