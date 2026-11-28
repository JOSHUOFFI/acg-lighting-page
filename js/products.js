const image = path => `assets/images/${path}`;
const categories = [
  {name:'Chandeliers', slug:'chandeliers', image:image('products/chandelier-crystal.webp'), width:1800, height:1200, alt:'Close detail of a crystal chandelier with faceted glass', count:'Statement pieces'},
  {name:'Pendant Lights', slug:'pendant-lights', image:image('categories/pendant-lights.webp'), width:1100, height:1650, alt:'Three modern pendant fixtures above a kitchen island', count:'A softer focus'},
  {name:'Ceiling Lights', slug:'ceiling-lights', image:image('categories/ceiling-lights.webp'), width:1000, height:1500, alt:'Recessed ceiling spotlights in a contemporary installation', count:'Beautiful overhead'},
  {name:'LED Bulbs', slug:'led-bulbs', image:image('products/led-bulb.webp'), width:900, height:600, alt:'Warm filament LED bulb on a neutral background', count:'Everyday essentials'},
  {name:'Rope & Strip Lights', slug:'rope-strip-lights', image:image('categories/led-strip-lighting.webp'), width:1100, height:825, alt:'Architectural accent strip lighting along a modern interior', count:'Create an atmosphere'},
  {name:'Wall Lights', slug:'wall-lights', image:image('products/wall-sconce.webp'), width:1000, height:1250, alt:'Geometric wall sconce casting warm light on a textured wall', count:'Layers of light'},
  {name:'Electrical Accessories', slug:'electrical-accessories', image:image('products/switch-socket.webp'), width:1000, height:750, alt:'Contemporary black wall switch and electrical socket', count:'The finishing details'},
  {name:'Outdoor Lighting', slug:'outdoor-lighting', image:image('categories/outdoor-lighting.webp'), width:1200, height:800, alt:'Exterior wall light illuminating a modern facade', count:'Light beyond the walls'}
];
// All products and prices below are demonstrations; none are verified ACG Lightning prices or stock.
const products = [
  {name:'Aurelia Crystal Chandelier',category:'Chandeliers',price:285000,image:image('products/chandelier-crystal.webp'),width:1800,height:1200,alt:'Faceted crystal detail of a chandelier'},
  {name:'Forma Brass Pendant',category:'Pendant Lights',price:68000,image:image('categories/pendant-lights.webp'),width:1100,height:1650,alt:'Pendant lights above a kitchen island'},
  {name:'Halo Recessed Ceiling Light',category:'Ceiling Lights',price:42000,image:image('categories/ceiling-lights.webp'),width:1000,height:1500,alt:'Recessed ceiling spotlight installation'},
  {name:'Warm Glow LED Bulb · 9W',category:'LED Bulbs',price:4500,image:image('products/led-bulb.webp'),width:900,height:600,alt:'Amber filament LED bulb'},
  {name:'Ambient LED Strip · 5m',category:'Rope & Strip Lights',price:18500,image:image('categories/led-strip-lighting.webp'),width:1100,height:825,alt:'Linear LED accent lighting detail'},
  {name:'Arc Wall Sconce',category:'Wall Lights',price:32000,image:image('products/wall-sconce.webp'),width:1000,height:1250,alt:'Warm geometric wall sconce'},
  {name:'Luma Switch & Socket Set',category:'Electrical Accessories',price:12500,image:image('products/switch-socket.webp'),width:1000,height:750,alt:'Black electrical wall switch and socket'},
  {name:'Courtyard Outdoor Lantern',category:'Outdoor Lighting',price:56000,image:image('categories/outdoor-lighting.webp'),width:1200,height:800,alt:'Outdoor fixture illuminating an exterior wall'}
];
const getEnquiryUrl = subject => {
  const raw = window.ACG_CONTACT?.whatsappNumber || '';
  const digits = raw.replace(/\D/g, '');
  if (!/^\d{8,15}$/.test(digits)) return '#contact';
  const message = encodeURIComponent(`Hello ACG Lightning, I would like to make an enquiry about ${subject}.`);
  return `https://wa.me/${digits}?text=${message}`;
};
const categoryGrid = document.querySelector('#category-grid');
if (categoryGrid) categoryGrid.innerHTML = categories.map(item => `<a class="category-card image-frame image-pending" id="${item.slug}" href="${getEnquiryUrl(item.name)}"><img class="content-image" src="${item.image}" alt="${item.alt}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"><span>${item.name}<small>${item.count} ↗</small></span></a>`).join('');
const productGrid = document.querySelector('#product-grid');
if (productGrid) productGrid.innerHTML = products.map(item => {
  const slug = item.category.toLowerCase().replaceAll(' & ', '-').replaceAll(' ', '-');
  return `<article class="product-card" id="${slug}"><div class="product-photo image-frame image-pending"><img class="content-image" src="${item.image}" alt="${item.alt}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"></div><div class="product-info"><h3>${item.name}</h3><p>${item.category}</p><a class="product-enquire" href="${getEnquiryUrl(item.name)}" ${getEnquiryUrl(item.name).startsWith('https') ? 'target="_blank" rel="noopener noreferrer"' : ''}>Enquire ↗</a></div></article>`;
}).join('');
