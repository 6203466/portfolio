// Put your photo (ideally a background-removed PNG) at photo.png, then run: npm run images
import sharp from 'sharp';
for (const w of [1100, 720, 420]) await sharp('photo.png').resize({ width: w }).webp({ quality: 86 }).toFile(`public/assets/portrait-${w}.webp`);
await sharp('photo.png').resize(1200, 630, { fit: 'contain', background: '#07070a' }).jpeg().toFile('public/assets/og-image.jpg');
