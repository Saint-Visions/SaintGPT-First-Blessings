// Simple script to generate placeholder icons
// In production, you would use proper image processing tools like sharp or imagemagick

const fs = require('fs');
const path = require('path');

const iconSizes = [
  { size: 16, name: 'favicon-16x16.png' },
  { size: 32, name: 'favicon-32x32.png' },
  { size: 72, name: 'icon-72x72.png' },
  { size: 96, name: 'icon-96x96.png' },
  { size: 128, name: 'icon-128x128.png' },
  { size: 144, name: 'icon-144x144.png' },
  { size: 152, name: 'icon-152x152.png' },
  { size: 180, name: 'apple-touch-icon.png' },
  { size: 192, name: 'icon-192x192.png' },
  { size: 384, name: 'icon-384x384.png' },
  { size: 512, name: 'icon-512x512.png' },
  { size: 150, name: 'mstile-150x150.png' }
];

// Create simplified SVG icons for each size
iconSizes.forEach(({ size, name }) => {
  const svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${Math.floor(size * 0.1)}" fill="#128455"/>
  <circle cx="${size/2}" cy="${size * 0.4}" r="${size * 0.15}" fill="#FFF09C"/>
  <text x="${size/2}" y="${size * 0.75}" text-anchor="middle" fill="#FFF09C" font-family="Arial, sans-serif" font-size="${size * 0.2}" font-weight="bold">S</text>
</svg>`;
  
  fs.writeFileSync(path.join(__dirname, '..', 'public', name.replace('.png', '.svg')), svgContent);
});

console.log('Generated icon SVG files. In production, convert these to PNG using a proper image processor.');
