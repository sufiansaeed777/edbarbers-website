const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/images';
const outputDir = './public/images';

// Get all JPEG files
const jpegFiles = fs.readdirSync(inputDir).filter(file => 
  file.endsWith('.jpg') || file.endsWith('.jpeg')
);

console.log(`Found ${jpegFiles.length} JPEG files to convert`);

async function convertToWebP() {
  for (const file of jpegFiles) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file.replace(/\.(jpg|jpeg)$/i, '.webp'));
    
    try {
      await sharp(inputPath)
        .webp({ quality: 85 })
        .toFile(outputPath);
      
      console.log(`✓ Converted ${file} to WebP`);
    } catch (error) {
      console.error(`✗ Error converting ${file}:`, error.message);
    }
  }
  
  console.log('\nConversion complete!');
  console.log('\nNext steps:');
  console.log('1. Update your React components to use .webp files');
  console.log('2. Keep original .jpg files as fallbacks for older browsers');
  console.log('3. Use <picture> element for progressive enhancement');
}

convertToWebP();