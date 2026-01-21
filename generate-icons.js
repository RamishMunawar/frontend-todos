// Simple icon generator script
// Run with: node generate-icons.js
// Requires: npm install canvas (or use online tool)

const fs = require('fs');
const path = require('path');

// For now, create a simple SVG icon that can be converted
const createSVGIcon = (size) => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2563eb;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.15}" fill="url(#grad)"/>
  <path d="M ${size * 0.3} ${size * 0.5} L ${size * 0.45} ${size * 0.65} L ${size * 0.7} ${size * 0.35}" 
        stroke="#ffffff" 
        stroke-width="${size * 0.08}" 
        stroke-linecap="round" 
        stroke-linejoin="round" 
        fill="none"/>
</svg>`;
};

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const publicDir = path.join(__dirname, 'public');

// Create public directory if it doesn't exist
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

console.log('Creating SVG icons...');
console.log('Note: You can convert these SVG files to PNG using an online tool like:');
console.log('https://convertio.co/svg-png/');
console.log('Or use ImageMagick: convert icon-192x192.svg icon-192x192.png\n');

sizes.forEach(size => {
  const svgContent = createSVGIcon(size);
  const filename = path.join(publicDir, `icon-${size}x${size}.svg`);
  fs.writeFileSync(filename, svgContent);
  console.log(`Created: icon-${size}x${size}.svg`);
});

console.log('\n✅ SVG icons created!');
console.log('📝 Next steps:');
console.log('1. Convert SVG files to PNG using an online converter');
console.log('2. Or use: npm install -g sharp-cli && sharp -i icon-192x192.svg -o icon-192x192.png');
console.log('3. Place all PNG files in the public folder');
