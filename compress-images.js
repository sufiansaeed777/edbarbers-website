const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = './public/images';
const outputDir = './public/images/compressed';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Images to compress with their target sizes
const imagesToCompress = [
  // Large PNGs - convert to JPEG
  { input: 'ed1.png', output: 'ed1.jpg', width: 1200, quality: 85 },
  { input: 'ed2.png', output: 'ed2.jpg', width: 1200, quality: 85 },
  { input: 'ed3.png', output: 'ed3.jpg', width: 1200, quality: 85 },
  { input: 'ed4.png', output: 'ed4.jpg', width: 1200, quality: 85 },
  { input: 'ed5.png', output: 'ed5.jpg', width: 1200, quality: 85 },
  
  // Large JPEGs
  { input: 'shop-door.jpeg', output: 'shop-door.jpeg', width: 1200, quality: 85 },
  { input: 'logo.jpeg', output: 'logo.jpeg', width: 800, quality: 90 },
  { input: 'shop-front.jpeg', output: 'shop-front.jpeg', width: 1200, quality: 85 },
  { input: 'interior1.jpeg', output: 'interior1.jpeg', width: 1000, quality: 85 },
  { input: 'interior2.jpeg', output: 'interior2.jpeg', width: 1000, quality: 85 },
  { input: 'ed_ownerr.jpeg', output: 'ed_ownerr.jpeg', width: 800, quality: 85 },
  
  // Gallery images
  { input: 'ed_photo1.jpg', output: 'ed_photo1.jpg', width: 800, quality: 85 },
  { input: 'ed_photo2.jpg', output: 'ed_photo2.jpg', width: 800, quality: 85 },
  { input: 'ed_photo3.jpg', output: 'ed_photo3.jpg', width: 800, quality: 85 },
  { input: 'ed_photo4.jpg', output: 'ed_photo4.jpg', width: 800, quality: 85 },
  { input: 'ed_photo5.jpg', output: 'ed_photo5.jpg', width: 800, quality: 85 },
  { input: 'ed_photo6.jpg', output: 'ed_photo6.jpg', width: 800, quality: 85 },
  { input: 'ed_photo7.jpg', output: 'ed_photo7.jpg', width: 800, quality: 85 },
  
  // Product images
  { input: 'waxcollection.jpeg', output: 'waxcollection.jpeg', width: 600, quality: 85 },
  { input: 'cologne.jpeg', output: 'cologne.jpeg', width: 600, quality: 85 },
  { input: 'beardoil.jpeg', output: 'beardoil.jpeg', width: 600, quality: 85 },
  { input: 'hairgel.jpeg', output: 'hairgel.jpeg', width: 600, quality: 85 },
  { input: 'facecream.jpeg', output: 'facecream.jpeg', width: 600, quality: 85 },
  { input: 'lemonclogne.jpeg', output: 'lemonclogne.jpeg', width: 600, quality: 85 },
  { input: 'haiewax.jpeg', output: 'haiewax.jpeg', width: 600, quality: 85 },
  { input: 'hairsoray.jpeg', output: 'hairsoray.jpeg', width: 600, quality: 85 },
];

async function compressImages() {
  for (const img of imagesToCompress) {
    try {
      const inputPath = path.join(imagesDir, img.input);
      const outputPath = path.join(outputDir, img.output);
      
      await sharp(inputPath)
        .resize(img.width, null, {
          withoutEnlargement: true,
          fit: 'inside'
        })
        .jpeg({ quality: img.quality })
        .toFile(outputPath);
      
      const inputStats = fs.statSync(inputPath);
      const outputStats = fs.statSync(outputPath);
      const reduction = ((1 - outputStats.size / inputStats.size) * 100).toFixed(1);
      
      console.log(`✓ ${img.input} → ${img.output}`);
      console.log(`  Size: ${(inputStats.size / 1024 / 1024).toFixed(2)}MB → ${(outputStats.size / 1024 / 1024).toFixed(2)}MB (${reduction}% reduction)`);
    } catch (error) {
      console.error(`✗ Error compressing ${img.input}:`, error.message);
    }
  }
  
  console.log('\nCompression complete! Now copy files from ./public/images/compressed back to ./public/images');
}

compressImages();