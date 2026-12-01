import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// -------------------------------------------------------------------
// BOOTSTRAP SCRIPT
// -------------------------------------------------------------------
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const inputDir = path.join(root, 'presentations');
const outputDir = path.join(root, 'dist');
const basePrefix = '';

// Search for presentations
const presentations = fs
    .readdirSync(inputDir, {withFileTypes: true})
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

// Exit, if no presentations found
if (presentations.length === 0) {
  console.error('No presentations found');
  process.exit(1);
}

// -------------------------------------------------------------------
// BUILD PRESENTATIONS FOR DEPLOYMENT
// -------------------------------------------------------------------
fs.rmSync(outputDir, {recursive: true, force: true});
fs.mkdirSync(outputDir, {recursive: true});

// Extract frontmatter from slides.md
function readSlideFrontmatter(name) {
  const slidesFile = path.join(inputDir, name, 'slides.md');
  if (fs.existsSync(slidesFile)) {
    const content = fs.readFileSync(slidesFile, 'utf8');

    const getValue = (key) => {
      const match = content.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
      return match ? match[1].trim() : '';
    };

    return {
      dir_name: name,
      title: getValue('title'),
      background: getValue('background'),
      alt: getValue('backgroundAlt'),
      author: getValue('author'),
      summary: getValue('summary')
    };
  }
}

// Array to store presentation cards
let presentationCards = [];

// Build presentations and create presentation cards
for (const name of presentations) {
  const outDir = path.join(outputDir, name);
  const presentation = readSlideFrontmatter(name);

  // Build presentation
  console.log(`\n▶ Building "${presentation.title}" (${name})…`);
  execSync(
      `pnpm slidev build --base ${basePrefix}/${name}/ --out "${outDir}"`,
      {cwd: path.join(inputDir, name), stdio: 'inherit'}
  );

  // Add a presentation card to the array
  console.log(`\n▶ Adding presentation card for "${presentation.title}" (${name})…`);
  console.log(presentation);
  presentationCards.push(presentation);

  console.log(`✔ Built "${presentation.title}" → dist/${name}/`);
}

// Presentation card template
const cards = presentationCards.map(presentation => `
  <div class="lg:col-6 my-2">
    <div class="card card-row h-100">
      <img src="${presentation.dir_name}/${presentation.background}" 
           class="card-img-start object-fit-cover w-50" 
           alt="${presentation.alt}">
      <div class="card-body">
        <div class="mt-2 mb-0 h5">${presentation.title}</div>
        <div class="fg-3">${presentation.author}</div>
        <div class="card-text fg-2">${presentation.summary}</div>
        <a class="btn" href="./${presentation.dir_name}/">Launch</a>
      </div>
    </div>
  </div>
`).join('');

// Prepare index.html with presentation cards
const templatePath = path.join(__dirname, 'templates', 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');
const indexHtml = template.replace('{{ cards }}', cards);
fs.writeFileSync(path.join(outputDir, 'index.html'), indexHtml);

// Move favicon.png and laptop.jpg to dist/
const img1 = fs.readFileSync(path.join(__dirname, 'favicon.png'));
const img2 = fs.readFileSync(path.join(__dirname, 'laptop.jpg'));
fs.writeFileSync(path.join(outputDir, 'favicon.png'), img1);
fs.writeFileSync(path.join(outputDir, 'laptop.jpg'), img2);

console.log('\n✔ Generated dist/index.html');
console.log(`\n🎉 Done! Built ${presentations.length} presentation(s) into dist/`);
