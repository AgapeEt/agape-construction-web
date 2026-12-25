// Every project photo has an 800px sibling made by `npm run images`.
// Spread the result on an <img> so the browser picks the right one.
export const photo = (src, sizes) => ({
  src,
  srcSet: `${src.replace(/\.jpg$/, '-800.jpg')} 800w, ${src} 1920w`,
  sizes,
});
