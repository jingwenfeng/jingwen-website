import fs from 'node:fs';
const routes = ['/', '/about', '/research', '/research/human-robot-creative-collaboration', '/research/geometry-routed-beethoven-motifs', '/research/beethoven-next-note-prediction', '/research/humanitarian-early-warning-graph-diffusion', '/research/heart-disease-prediction', '/creative', '/updates', '/contact'];
const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url><loc>https://jingwencutee.com${route}</loc></url>`).join('
')}
</urlset>
`;
fs.writeFileSync('public/sitemap.xml', body);
