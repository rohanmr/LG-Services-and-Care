import { copyFile, mkdir } from 'node:fs/promises';

const destination = 'assets/vendor';
await mkdir(destination, { recursive: true });
const files = [
  ['aos/dist/aos.js', 'aos.js'],
  ['aos/dist/aos.css', 'aos.css'],
  ['aos/LICENSE', 'AOS-LICENSE.txt'],
  ['@fontsource/poppins/LICENSE', 'Poppins-LICENSE.txt'],
  ['tailwindcss/LICENSE', 'Tailwind-LICENSE.txt']
];
for (const weight of [400, 500, 600, 700]) {
  const filename = `poppins-latin-${weight}-normal.woff2`;
  files.push([`@fontsource/poppins/files/${filename}`, filename]);
}
await Promise.all(files.map(([source, name]) =>
  copyFile(`node_modules/${source}`, `${destination}/${name}`)
));
