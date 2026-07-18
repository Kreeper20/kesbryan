import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputDir = './src/assets/Books';
const outputDir = './src/assets/Books/optimized';

fs.mkdirSync(outputDir, { recursive: true });

fs.readdirSync(inputDir).forEach(file => {
    if (/\.(png|jpg|jpeg)$/i.test(file)) {
        sharp(path.join(inputDir, file))
            .resize({ width: 900, withoutEnlargement: true })
            .webp({ quality: 82 })
            .toFile(path.join(outputDir, file.replace(/\.\w+$/, '.webp')));
    }
});