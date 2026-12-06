import { defineConfig } from 'vite';
import { wedding } from './src/config.js';

const html = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
export default defineConfig({
  base: './',
  plugins: [{
    name: 'wedding-metadata',
    transformIndexHtml(source) {
      return source.replaceAll('<!--TITLE-->', html(wedding.metadata.title))
        .replaceAll('__TITLE__', html(wedding.metadata.title))
        .replace('__PREVIEW__', html(wedding.metadata.preview))
        .replaceAll('__MONOGRAM__', html(wedding.monogram))
        .replace('__OPEN__', html(wedding.copy.openInvitation))
        .replaceAll('__DESCRIPTION__', html([wedding.shortNames, wedding.date, wedding.venue].join(' · ')));
    }
  }]
});
