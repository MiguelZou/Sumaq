// Genera los iconos PNG de la PWA a partir de public/icons/icon.svg
// Uso: npm run icons
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'public', 'icons');
const svgPath = path.join(outDir, 'icon.svg');

await mkdir(outDir, { recursive: true });
const svg = await readFile(svgPath, 'utf8');

// Para el icono maskable, el arte se reduce al 84 % para respetar la zona segura.
const maskableSvg = svg.replace(
  '<g id="sumaq-art">',
  '<g id="sumaq-art" transform="translate(256 256) scale(0.84) translate(-256 -256)">',
);

if (maskableSvg === svg) {
  throw new Error('No se encontró el grupo "sumaq-art" en icon.svg');
}

const render = (source, size) =>
  sharp(Buffer.from(source), { density: 384 })
    .resize(size, size, { fit: 'cover' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, `icon-${size}.png`));

await Promise.all([
  render(svg, 192),
  render(svg, 512),
  // La versión maskable se guarda en su propio archivo.
  sharp(Buffer.from(maskableSvg), { density: 384 })
    .resize(512, 512, { fit: 'cover' })
    .png({ compressionLevel: 9 })
    .toFile(path.join(outDir, 'maskable-512.png')),
]);

console.log('Iconos generados en public/icons: icon-192.png, icon-512.png, maskable-512.png');
